import { checkLead, isBot, submitLeadToZoho, withSource, zohoResult, ZOHO_WEB_TO_LEAD_URL } from "./submitLead";

const RETURN = "https://www.ridgehq.app/thank-you";
const valid: [string, string][] = [
  ["Last Name", "Test"],
  ["Email", "test@example.com"],
  ["Company", "Example Ski School"],
  ["Address - City", "Verbier"],
  ["Address - Country / Region", "Other"],
];

function fakeFetch(res: { status: number; location?: string; body?: string } | Error) {
  return jest.fn<Promise<Response>, Parameters<typeof fetch>>(async () => {
    if (res instanceof Error) throw res;
    return new Response(res.body ?? "", {
      status: res.status,
      headers: res.location ? { location: res.location } : {},
    });
  });
}

describe("checkLead", () => {
  it("keeps known fields, trims them and drops unknown ones", () => {
    const r = checkLead([...valid, ["Email", " a@b.co "], ["xmIwtLD", "tampered"], ["Evil", "x"]]);
    expect(r.ok).toBe(true);
    if (r.ok) {
      expect(r.fields.Email).toBe("a@b.co");
      expect(r.fields).not.toHaveProperty("xmIwtLD");
      expect(r.fields).not.toHaveProperty("Evil");
    }
  });

  it("names missing, unselected, too-long and malformed fields", () => {
    const r = checkLead([
      ["Last Name", ""],
      ["Email", "not-an-email"],
      ["Company", "x".repeat(201)],
      ["Address - City", "Verbier"],
      ["Address - Country / Region", "-None-"],
    ]);
    expect(r).toEqual({ ok: false, invalid: ["Last Name", "Email", "Company", "Address - Country / Region"] });
  });
});

describe("isBot", () => {
  it("is true only when the honeypot has a value", () => {
    expect(isBot([["aG9uZXlwb3Q", ""]])).toBe(false);
    expect(isBot([["aG9uZXlwb3Q", "spam"]])).toBe(true);
  });
});

describe("zohoResult", () => {
  const page = (body: string) => zohoResult({ status: 200, location: null, body }, RETURN);
  const redirect = (location: string) => zohoResult({ status: 302, location, body: "" }, RETURN);

  it("accepts a redirect to the return URL", () => {
    expect(redirect(`${RETURN}?x=1`)).toBe("accepted");
  });
  it("accepts a page that redirects to the return URL in script or meta", () => {
    expect(page(`<script>location.href='${RETURN}'</script>`)).toBe("accepted");
    expect(page(`<script>var u="https:\\/\\/www.ridgehq.app\\/thank-you";window.location.replace(u)</script>`)).toBe("accepted");
    expect(page(`<meta http-equiv="refresh" content="0;url=${RETURN}">`)).toBe("accepted");
  });
  it("accepts Zoho's own thank-you page, shown when it ignores the return URL", () => {
    expect(page("<div>Thank you for submitting your response.</div>")).toBe("accepted");
  });
  it("does not count a return URL that is only printed in the page", () => {
    expect(page(`<p>Error</p><input type="hidden" name="returnURL" value="${RETURN}">`)).toBe("unconfirmed");
    expect(page(`<a href="${RETURN}">Back</a>`)).toBe("unconfirmed");
    expect(page(`<script type="application/json">{"location":"${RETURN}"}</script>`)).toBe("unconfirmed");
    expect(page(`<script type="text/javascript">location.href="${RETURN}"</script>`)).toBe("accepted");
    expect(page(`<script>var returnURL="${RETURN}"; var location_id=1; log(window.location)</script>`)).toBe("unconfirmed");
  });
  it("says unconfirmed for a page it doesn't know, and rejected for an error or a redirect elsewhere", () => {
    expect(page("<p>Something</p>")).toBe("unconfirmed");
    expect(redirect("https://crm.zoho.in/error")).toBe("rejected");
    expect(zohoResult({ status: 500, location: null, body: RETURN }, RETURN)).toBe("rejected");
  });
  it("treats a relative Location as a Zoho page, not our return URL", () => {
    expect(redirect("/thank-you")).toBe("rejected");
  });
  it("rejects look-alike targets that only share a prefix or host", () => {
    for (const url of [`${RETURN}-unrelated`, `${RETURN}/`, "https://www.ridgehq.app.evil.example/thank-you"]) expect(redirect(url)).toBe("rejected");
    expect(page(`<script>location.href='${RETURN}-x'</script>`)).toBe("unconfirmed");
  });
});

describe("withSource", () => {
  it("names the form above the message, and ignores a source it doesn't know", () => {
    expect(withSource({ Description: "Hello" }, "pricing").Description).toBe("[Website: Pricing enquiry]\nHello");
    expect(withSource({}, "pilot").Description).toBe("[Website: Design partner application]");
    for (const bad of [null, "toString", "<b>"]) expect(withSource({ Description: "Hello" }, bad)).toEqual({ Description: "Hello" });
  });
});

describe("field parity with the old form", () => {
  it("forwards every visitor field under its Zoho name", async () => {
    const all: Record<string, string> = {
      "First Name": "Ana",
      "Last Name": "Test",
      Email: "ana@example.com",
      Phone: "+41 27 000 00 00",
      Company: "Example Ski School",
      Website: "https://example.com",
      "Address - City": "Verbier",
      "Address - Country / Region": "Other",
      Description: "Two hundred lessons a week.",
      zc_gad: "gclid-123",
    };
    const r = checkLead(Object.entries(all));
    expect(r.ok).toBe(true);
    const f = fakeFetch({ status: 302, location: RETURN });
    await submitLeadToZoho(r.ok ? r.fields : {}, RETURN, f);
    const sent = new URLSearchParams(String(f.mock.calls[0][1]?.body));
    for (const [k, v] of Object.entries(all)) expect(sent.get(k)).toBe(v);
    for (const k of ["xnQsjsdp", "xmIwtLD", "actionType", "returnURL", "aG9uZXlwb3Q"]) expect(sent.has(k)).toBe(true);
  });
});

describe("blank optional fields", () => {
  it("are still sent, empty, like the old browser post", async () => {
    const r = checkLead([
      ...valid,
      ["First Name", ""],
      ["Phone", " "],
      ["Website", ""],
      ["Description", ""],
      ["zc_gad", ""],
    ]);
    expect(r.ok).toBe(true);
    const f = fakeFetch({ status: 302, location: RETURN });
    await submitLeadToZoho(r.ok ? r.fields : {}, RETURN, f);
    const sent = new URLSearchParams(String(f.mock.calls[0][1]?.body));
    for (const k of ["First Name", "Phone", "Website", "Description", "zc_gad"]) expect(sent.get(k)).toBe("");
  });
});

describe("submitLeadToZoho", () => {
  const fields = { "Last Name": "Test", Email: "test@example.com" };

  it("posts the fields plus Zoho's fixed identifiers, without following redirects", async () => {
    const f = fakeFetch({ status: 302, location: RETURN });
    await expect(submitLeadToZoho(fields, RETURN, f)).resolves.toBe("accepted");
    const [url, init] = f.mock.calls[0];
    expect(url).toBe(ZOHO_WEB_TO_LEAD_URL);
    expect(init?.redirect).toBe("manual");
    const sent = new URLSearchParams(String(init?.body));
    expect(sent.get("Last Name")).toBe("Test");
    expect(sent.get("returnURL")).toBe(RETURN);
    expect(sent.get("actionType")).toBe("TGVhZHM=");
    expect(sent.get("xnQsjsdp")).toMatch(/^[0-9a-f]{64}$/);
    expect(sent.get("aG9uZXlwb3Q")).toBe("");
  });

  it("reports a rejection and an unreachable Zoho", async () => {
    await expect(submitLeadToZoho(fields, RETURN, fakeFetch({ status: 400, body: "error" }))).resolves.toBe("rejected");
    await expect(submitLeadToZoho(fields, RETURN, fakeFetch(new Error("offline")))).resolves.toBe("unreachable");
  });

  it("gives Zoho 10 seconds, then says the lead is unconfirmed", async () => {
    const controller = new AbortController();
    const timeout = jest.spyOn(AbortSignal, "timeout").mockReturnValue(controller.signal);
    const f = jest.fn<Promise<Response>, Parameters<typeof fetch>>(
      (_url, init) =>
        new Promise((_resolve, reject) =>
          init?.signal?.addEventListener("abort", () => reject(new DOMException("timed out", "TimeoutError"))),
        ),
    );
    const pending = submitLeadToZoho(fields, RETURN, f);
    expect(timeout).toHaveBeenCalledWith(10_000);
    expect(f.mock.calls[0][1]?.signal).toBe(controller.signal);
    controller.abort();
    await expect(pending).resolves.toBe("unconfirmed");
    timeout.mockRestore();
  });

  it("reports unconfirmed when a 2xx answer is cut off", async () => {
    const broken = { status: 200, headers: new Headers(), text: () => Promise.reject(new Error("timeout")) } as unknown as Response;
    const f = jest.fn<Promise<Response>, Parameters<typeof fetch>>(async () => broken);
    await expect(submitLeadToZoho(fields, RETURN, f)).resolves.toBe("unconfirmed");
  });
});
