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
  const headers: Record<string, string> = { "content-type": "application/x-www-form-urlencoded" };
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
    zohoAnswers(200);
    const res = await post(valid);
    expect(res.status).toBe(502);
    expect(await res.json()).toEqual({ ok: false, error: "rejected" });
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

  it("builds the return URL from the forwarded public host", async () => {
    zohoAnswers(302, "https://preview.example.app/thank-you");
    const res = await POST(
      new NextRequest(`${ORIGIN}/api/lead`, {
        method: "POST",
        headers: {
          accept: "application/json",
          "content-type": "application/x-www-form-urlencoded",
          "x-forwarded-host": "preview.example.app",
          "x-forwarded-proto": "https",
        },
        body: new URLSearchParams(valid).toString(),
      }),
    );
    expect(await res.json()).toEqual({ ok: true });
    expect(new URLSearchParams(zoho.mock.calls[0][1].body).get("returnURL")).toBe("https://preview.example.app/thank-you");
  });

  it("redirects a plain form post: /thank-you on success, back to the form on failure", async () => {
    zohoAnswers(302, `${ORIGIN}/thank-you`);
    let res = await post(valid, false, `${ORIGIN}/book-demo`);
    expect(res.status).toBe(303);
    expect(res.headers.get("location")).toBe("/thank-you");

    zohoAnswers(200);
    res = await post(valid, false, `${ORIGIN}/book-demo?utm=x`);
    expect(res.headers.get("location")).toBe("/book-demo?lead=failed#lead-form");

    res = await post(valid, false, "https://evil.example/page");
    expect(res.headers.get("location")).toBe("/contact?lead=failed#lead-form");
  });
});
