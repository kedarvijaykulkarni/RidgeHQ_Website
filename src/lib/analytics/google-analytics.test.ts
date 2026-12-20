import { safeUrl } from "./google-analytics";

describe("safeUrl", () => {
  it("keeps campaign parameters and drops everything else", () => {
    expect(safeUrl("https://www.ridgehq.app/pricing?utm_source=x&email=a%40b.co&gclid=1#form")).toBe("https://www.ridgehq.app/pricing?utm_source=x&gclid=1");
    expect(safeUrl("https://www.ridgehq.app/contact?lead=failed")).toBe("https://www.ridgehq.app/contact");
  });
  it("drops a campaign value that holds an email address, and sign-in details", () => {
    expect(safeUrl("https://user:pw@example.com/a?utm_content=a@b.co")).toBe("https://example.com/a");
    expect(safeUrl("https://example.com/a?utm_content=ok&utm_content=a@b.co")).toBe("https://example.com/a");
    expect(safeUrl("https://example.com/a?utm_content=a%252540b.co&utm_term=%2B17860000000")).toBe("https://example.com/a");
  });
  it("keeps an accented campaign name", () => {
    expect(new URL(safeUrl("https://example.com/a?utm_campaign=%C3%89cole+de+ski")).searchParams.get("utm_campaign")).toBe("École de ski");
  });
  it("returns nothing for something that isn't a URL", () => expect(safeUrl("")).toBe(""));
});
