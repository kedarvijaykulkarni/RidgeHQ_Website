/** @jest-environment jsdom */
import { act, fireEvent, render, screen } from "@testing-library/react";
import { axe, toHaveNoViolations } from "jest-axe";
import { renderToStaticMarkup } from "react-dom/server";
import { CustomLeadForm } from "./CustomLeadForm";

expect.extend(toHaveNoViolations);

const push = jest.fn();
// The live error (not the no-JS #lead-failed notice, which jsdom cannot hide: no CSS).
const liveError = () => document.getElementById("lead-error");
jest.mock("next/navigation", () => ({ useRouter: () => ({ push }) }));
jest.mock("next/script", () => ({ __esModule: true, default: () => null }));

function fill() {
  const set = (label: RegExp, value: string) => fireEvent.change(screen.getByLabelText(label), { target: { value } });
  set(/Last Name/, "Test");
  set(/Work Email/, "test@example.com");
  set(/Company Name/, "Example Ski School");
  set(/City/, "Verbier");
  set(/Country/, "Other");
}

const submit = () => act(async () => {
  fireEvent.submit(screen.getByRole("button", { name: /Apply/ }).closest("form")!);
});

function answer(status: number, body: object) {
  global.fetch = jest.fn().mockResolvedValue({ ok: status < 300, status, json: async () => body }) as unknown as typeof fetch;
}

beforeEach(() => push.mockReset());

describe("CustomLeadForm", () => {
  it("starts the message box with the page's own text, or empty", () => {
    const { unmount } = render(<CustomLeadForm defaultMessage="Please tell me when the referral program opens." />);
    expect((screen.getByLabelText(/Tell us about your operation/) as HTMLTextAreaElement).value).toMatch(/referral program/);
    unmount();
    render(<CustomLeadForm />);
    expect((screen.getByLabelText(/Tell us about your operation/) as HTMLTextAreaElement).value).toBe("");
  });

  it("keeps every field's id, Zoho name, label, required flag and limit", () => {
    render(<CustomLeadForm />);
    const expected: [string, string, string, boolean, number | null][] = [
      ["First_Name", "First Name", "First Name", false, 40],
      ["Last_Name", "Last Name", "Last Name", true, 80],
      ["Email", "Email", "Work Email", true, 100],
      ["Phone", "Phone", "Phone Number", false, 30],
      ["Company", "Company", "Company Name", true, 200],
      ["Website", "Website", "Website", false, 255],
      ["Address_-_City", "Address - City", "City", true, 255],
      ["Address_-_Country_/_Region", "Address - Country / Region", "Country / Region", true, null],
      ["Description", "Description", "Tell us about your operation and challenges", false, 5000],
    ];
    for (const [id, name, label, required, max] of expected) {
      const el = document.getElementById(id) as HTMLInputElement;
      expect(el.getAttribute("name")).toBe(name);
      expect(document.querySelector(`label[for="${id}"]`)?.textContent?.replace("*(required)", "").trim()).toBe(label);
      expect(el.required).toBe(required);
      expect(el.getAttribute("maxlength")).toBe(max === null ? null : String(max));
    }
    const form = document.querySelector("form")!;
    expect(form.getAttribute("action")).toBe("/api/lead");
    expect(form.querySelector('input[type="hidden"][name="zc_gad"]')).not.toBeNull();
    expect(form.querySelector('input[type="hidden"][name="aG9uZXlwb3Q"]')).not.toBeNull();
  });

  it("goes to /thank-you only after the server confirms the lead", async () => {
    answer(200, { ok: true });
    render(<CustomLeadForm />);
    fill();
    await submit();
    const [url, init] = (global.fetch as jest.Mock).mock.calls[0];
    expect(url).toBe("/api/lead");
    expect(String(init.body)).toContain("Company=Example+Ski+School");
    expect(push).toHaveBeenCalledWith("/thank-you");
    expect(liveError()).toBeNull();
  });

  it("shows the rejection, keeps the answers and lets the visitor retry", async () => {
    answer(502, { ok: false, error: "rejected" });
    const { container } = render(<CustomLeadForm />);
    fill();
    await submit();
    expect(push).not.toHaveBeenCalled();
    expect(liveError()?.textContent).toContain("couldn't send your details");
    expect((screen.getByLabelText(/Company Name/) as HTMLInputElement).value).toBe("Example Ski School");
    expect((screen.getByRole("button", { name: /Apply/ }) as HTMLButtonElement).disabled).toBe(false);
    expect(await axe(container)).toHaveNoViolations();
  });

  it("sends one request when the visitor submits twice quickly", async () => {
    let resolve!: (v: unknown) => void;
    global.fetch = jest.fn(() => new Promise((r) => (resolve = r))) as unknown as typeof fetch;
    render(<CustomLeadForm />);
    fill();
    const form = screen.getByRole("button", { name: /Apply/ }).closest("form")!;
    fireEvent.submit(form);
    fireEvent.submit(form);
    expect(global.fetch).toHaveBeenCalledTimes(1);
    await act(async () => resolve({ ok: true, status: 200, json: async () => ({ ok: true }) }));
    expect(push).toHaveBeenCalledTimes(1);
  });

  it("doesn't invite a second copy when the answer is missing or unclear", async () => {
    for (const body of [{ ok: false, error: "unconfirmed" }, {}]) {
      answer(504, body);
      const { unmount } = render(<CustomLeadForm />);
      fill();
      await submit();
      expect(liveError()?.textContent).toContain("couldn't confirm");
      unmount();
    }
  });

  it("gives up after twenty seconds instead of sending forever", async () => {
    jest.useFakeTimers();
    global.fetch = jest.fn(
      (_url, init) => new Promise((_r, reject) => init.signal.addEventListener("abort", () => reject(new Error("aborted")))),
    ) as unknown as typeof fetch;
    render(<CustomLeadForm />);
    fill();
    await submit();
    await act(async () => void jest.advanceTimersByTime(20_000));
    expect(liveError()?.textContent).toContain("couldn't confirm");
    jest.useRealTimers();
  });

  it("doesn't pull a visitor to /thank-you after they have left the page", async () => {
    let resolve!: (v: unknown) => void;
    global.fetch = jest.fn(() => new Promise((r) => (resolve = r))) as unknown as typeof fetch;
    const { unmount } = render(<CustomLeadForm source="demo" />);
    fill();
    await submit();
    expect(String((global.fetch as jest.Mock).mock.calls[0][1].body)).toContain("lead_source=demo");
    unmount();
    await act(async () => resolve({ ok: true, status: 200, json: async () => ({ ok: true }) }));
    expect(push).not.toHaveBeenCalled();
  });

  it("names the fields the server refused", async () => {
    answer(400, { ok: false, error: "invalid", fields: ["Email", "Address - City"] });
    render(<CustomLeadForm />);
    fill();
    await submit();
    expect(liveError()?.textContent).toBe("Please check: Work Email, City.");
  });

  it("server-renders a no-JavaScript failure notice that only :target reveals", () => {
    const html = renderToStaticMarkup(<CustomLeadForm />);
    expect(html).toContain('id="lead-failed"');
    expect(html).toMatch(/<p id="lead-failed" role="alert" tabindex="-1" class="hidden target:block/);
    expect(html).toContain("couldn&#x27;t send your details");
  });
});
