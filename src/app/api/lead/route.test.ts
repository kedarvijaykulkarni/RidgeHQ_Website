import { NextRequest } from "next/server";
import { POST } from "./route";

const ORIGIN = "https://www.ridgehq.app";
const valid = {
  "Last Name": "Test",
  Email: "test@example.com",
  Company: "Example Ski School",
  "Address - City": "Verbier",
  "Address - Country / Region": "Other",
  aG9uZXlwb3Q: "",
};

function post(fields: Record<string, string>, json = true, referer?: string) {
  const headers: Record<string, string> = { "content-type": "application/x-www-form-urlencoded", origin: ORIGIN };
  if (json) headers.accept = "application/json";
  if (referer) headers.referer = referer;
  return POST(new NextRequest(`${ORIGIN}/api/lead`, { method: "POST", headers, body: new URLSearchParams(fields).toString() }));
}

let zoho: jest.Mock;
beforeEach(() => {
  zoho = jest.fn();
  global.fetch = zoho as unknown as typeof fetch;
  jest.spyOn(console, "warn").mockImplementation(() => {});
});
afterEach(() => jest.restoreAllMocks());

const zohoAnswers = (status: number, location?: string) =>
  zoho.mockResolvedValue(new Response("", { status, headers: location ? { location } : {} }));

describe("POST /api/lead", () => {
  it("returns ok when Zoho sends the visitor on to /thank-you", async () => {
    zohoAnswers(302, `${ORIGIN}/thank-you`);
    const res = await post(valid);
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true });
    expect(new URLSearchParams(zoho.mock.calls[0][1].body).get("returnURL")).toBe(`${ORIGIN}/thank-you`);
  });

  it("reports a Zoho rejection instead of success", async () => {
    zohoAnswers(400);
    const res = await post(valid);
    expect(res.status).toBe(502);
    expect(await res.json()).toEqual({ ok: false, error: "rejected" });
  });

  it("says when Zoho's answer doesn't confirm the lead", async () => {
    zohoAnswers(200);
    const res = await post(valid);
    expect(res.status).toBe(504);
    expect(await res.json()).toEqual({ ok: false, error: "unconfirmed" });
    expect((await post(valid, false, `${ORIGIN}/pricing`)).headers.get("location")).toBe("/pricing?lead=unconfirmed#lead-unconfirmed");
  });

  it("tells sales which form was used", async () => {
    zohoAnswers(302, `${ORIGIN}/thank-you`);
    await post({ ...valid, lead_source: "pricing" });
    expect(new URLSearchParams(zoho.mock.calls[0][1].body).get("Description")).toBe("[Website: Pricing enquiry]");
  });

  it("stops one address from sending lead after lead", async () => {
    zohoAnswers(302, `${ORIGIN}/thank-you`);
    const statuses = [];
    for (let i = 0; i < 11; i++) statuses.push((await withHeaders({ "x-real-ip": "192.0.2.9" })).status);
    expect(statuses.slice(0, 10).every((x) => x === 200)).toBe(true);
    expect(statuses[10]).toBe(429);
    expect(zoho).toHaveBeenCalledTimes(10);
  });

  it("takes a message at its limit in any script", async () => {
    zohoAnswers(302, `${ORIGIN}/thank-you`);
    expect((await post({ ...valid, Description: "界".repeat(5000) })).status).toBe(200);
  });

  it("reports Zoho being unreachable", async () => {
    zoho.mockRejectedValue(new Error("offline"));
    const res = await post(valid);
    expect(res.status).toBe(504);
    expect(await res.json()).toEqual({ ok: false, error: "unreachable" });
  });

  it("refuses invalid input without calling Zoho", async () => {
    const res = await post({ ...valid, Email: "nope" });
    expect(res.status).toBe(400);
    expect(await res.json()).toEqual({ ok: false, error: "invalid", fields: ["Email"] });
    expect(zoho).not.toHaveBeenCalled();
  });

  it("answers bots like people but sends nothing", async () => {
    const res = await post({ ...valid, aG9uZXlwb3Q: "spam" });
    expect(await res.json()).toEqual({ ok: true });
    expect(zoho).not.toHaveBeenCalled();
  });

  const withHeaders = (headers: Record<string, string>, body: string = new URLSearchParams(valid).toString()) =>
    POST(
      new NextRequest(`${ORIGIN}/api/lead`, {
        method: "POST",
        headers: { accept: "application/json", "content-type": "application/x-www-form-urlencoded", origin: ORIGIN, ...headers },
        body,
      }),
    );
  const sentReturnUrl = () => new URLSearchParams(zoho.mock.calls[0][1].body).get("returnURL");

  it("refuses posts from other sites, or with no origin at all, without calling Zoho", async () => {
    expect((await withHeaders({ origin: "https://evil.example" })).status).toBe(403);
    const bare = await POST(
      new NextRequest(`${ORIGIN}/api/lead`, {
        method: "POST",
        headers: { accept: "application/json", "content-type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(valid).toString(),
      }),
    );
    expect(bare.status).toBe(403);
    expect(zoho).not.toHaveBeenCalled();
  });

  it("accepts a same-origin Referer when Origin is absent or null", async () => {
    zohoAnswers(302, `${ORIGIN}/thank-you`);
    const viaReferer = (origin?: string) =>
      POST(
        new NextRequest(`${ORIGIN}/api/lead`, {
          method: "POST",
          headers: {
            accept: "application/json",
            "content-type": "application/x-www-form-urlencoded",
            referer: `${ORIGIN}/book-demo`,
            ...(origin ? { origin } : {}),
          },
          body: new URLSearchParams(valid).toString(),
        }),
      );
    expect((await viaReferer()).status).toBe(200);
    expect((await viaReferer("null")).status).toBe(200);
    expect(zoho).toHaveBeenCalledTimes(2);
  });

  it("uses a forwarded host only when it is one of our deployments", async () => {
    process.env.VERCEL_URL = "preview.example.app";
    zohoAnswers(302, "https://preview.example.app/thank-you");
    const res = await withHeaders({
      "x-forwarded-host": "preview.example.app",
      "x-forwarded-proto": "https",
      origin: "https://preview.example.app",
    });
    delete process.env.VERCEL_URL;
    expect(await res.json()).toEqual({ ok: true });
    expect(sentReturnUrl()).toBe("https://preview.example.app/thank-you");
  });

  it("ignores a forged forwarded host and uses the site URL", async () => {
    zohoAnswers(302, `${ORIGIN}/thank-you`);
    await withHeaders({ "x-forwarded-host": "evil.example", "x-forwarded-proto": "https" });
    expect(sentReturnUrl()).toBe(`${ORIGIN}/thank-you`);
  });

  it("refuses a body over the limit even without Content-Length, and other content types", async () => {
    const big = new URLSearchParams({ ...valid, Description: "x".repeat(70 * 1024) }).toString();
    expect((await withHeaders({}, big)).status).toBe(413);
    expect((await withHeaders({ "content-type": "application/json" }, "{}")).status).toBe(415);
    expect((await withHeaders({ "content-type": "text/plain; note=application/x-www-form-urlencoded" })).status).toBe(415);
    expect(zoho).not.toHaveBeenCalled();
    zohoAnswers(302, `${ORIGIN}/thank-you`);
    expect((await withHeaders({ "content-type": "application/x-www-form-urlencoded; charset=UTF-8" })).status).toBe(200);
  });

  it("redirects a plain form post: /thank-you on success, back to the form on failure", async () => {
    zohoAnswers(302, `${ORIGIN}/thank-you`);
    let res = await post(valid, false, `${ORIGIN}/book-demo`);
    expect(res.status).toBe(303);
    expect(res.headers.get("location")).toBe("/thank-you");

    zohoAnswers(400);
    res = await post(valid, false, `${ORIGIN}/book-demo?utm=x`);
    expect(res.headers.get("location")).toBe("/book-demo?lead=failed#lead-failed");

    res = await post(valid, false, `${ORIGIN}//evil.example/page`);
    expect(res.headers.get("location")).toBe("/contact?lead=failed#lead-failed");

    res = await post(valid, false, "https://evil.example/page");
    expect(res.headers.get("location")).toBe("/contact?lead=failed#lead-failed");
  });
});
