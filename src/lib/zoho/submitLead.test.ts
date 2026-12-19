import { checkLead, isBot, submitLeadToZoho, zohoAccepted, ZOHO_WEB_TO_LEAD_URL } from "./submitLead";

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

describe("zohoAccepted", () => {
  it("accepts a redirect to the return URL", () => {
    expect(zohoAccepted({ status: 302, location: `${RETURN}?x=1`, body: "" }, RETURN)).toBe(true);
  });
  it("accepts a page that redirects to the return URL in script", () => {
    expect(zohoAccepted({ status: 200, location: null, body: `<script>location.href='${RETURN}'</script>` }, RETURN)).toBe(true);
  });
  it("rejects a redirect elsewhere, an error page and a server error", () => {
    expect(zohoAccepted({ status: 302, location: "https://crm.zoho.in/error", body: "" }, RETURN)).toBe(false);
    expect(zohoAccepted({ status: 200, location: null, body: "<p>Invalid form</p>" }, RETURN)).toBe(false);
    expect(zohoAccepted({ status: 500, location: null, body: RETURN }, RETURN)).toBe(false);
  });
  it("treats a relative Location as a Zoho page, not our return URL", () => {
    expect(zohoAccepted({ status: 302, location: "/thank-you", body: "" }, RETURN)).toBe(false);
  });
  it("rejects look-alike targets that only share a prefix or host", () => {
    expect(zohoAccepted({ status: 302, location: `${RETURN}-unrelated`, body: "" }, RETURN)).toBe(false);
    expect(zohoAccepted({ status: 302, location: `${RETURN}/`, body: "" }, RETURN)).toBe(false);
    expect(zohoAccepted({ status: 302, location: "https://www.ridgehq.app.evil.example/thank-you", body: "" }, RETURN)).toBe(false);
    expect(zohoAccepted({ status: 200, location: null, body: `<a href="${RETURN}-x">` }, RETURN)).toBe(false);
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
    await expect(submitLeadToZoho(fields, RETURN, fakeFetch({ status: 200, body: "error" }))).resolves.toBe("rejected");
    await expect(submitLeadToZoho(fields, RETURN, fakeFetch(new Error("offline")))).resolves.toBe("unreachable");
  });

  it("gives Zoho 10 seconds, then reports it unreachable", async () => {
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
    await expect(pending).resolves.toBe("unreachable");
    timeout.mockRestore();
  });

  it("reports unreachable when a 2xx answer is cut off", async () => {
    const broken = { status: 200, headers: new Headers(), text: () => Promise.reject(new Error("timeout")) } as unknown as Response;
    const f = jest.fn<Promise<Response>, Parameters<typeof fetch>>(async () => broken);
    await expect(submitLeadToZoho(fields, RETURN, f)).resolves.toBe("unreachable");
  });
});
