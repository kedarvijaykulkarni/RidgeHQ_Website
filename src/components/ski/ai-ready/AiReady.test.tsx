/**
 * @jest-environment jsdom
 */
import * as React from "react";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { axe, toHaveNoViolations } from "jest-axe";
import { AnswerCheck } from "./AnswerCheck";
import { Stations, stationStep } from "./Stations";
import { CopilotAndLogs } from "./CopilotAndLogs";
import { McpToken } from "./McpToken";
import { FactsChecklist } from "./FactsChecklist";

expect.extend(toHaveNoViolations);

const status = () => document.getElementById("rh-status")?.textContent;
const flush = (ms = 50) =>
  act(() => {
    jest.advanceTimersByTime(ms);
  });

beforeEach(() => {
  jest.useFakeTimers();
  document.getElementById("rh-status")?.remove();
});
afterEach(() => {
  jest.useRealTimers();
});

async function expectNoAxe(container: HTMLElement) {
  jest.useRealTimers();
  expect(await axe(container)).toHaveNoViolations();
}

describe("AnswerCheck", () => {
  it("scores right, wrong and didn't-know answers", async () => {
    const { container } = render(<AnswerCheck />);
    const score = document.getElementById("answers-score")!;
    expect(score.textContent).toBe("0 of 9 answers right");
    expect(score.getAttribute("aria-live")).toBe("polite");
    expect(screen.getAllByRole("combobox")).toHaveLength(9);

    fireEvent.change(screen.getByLabelText("Assistant 1, question 1"), { target: { value: "right" } });
    fireEvent.change(screen.getByLabelText("Assistant 2, question 1"), { target: { value: "right" } });
    fireEvent.change(screen.getByLabelText("Assistant 3, question 2"), { target: { value: "wrong" } });
    fireEvent.change(screen.getByLabelText("Assistant 1, question 3"), { target: { value: "none" } });
    expect(score.textContent).toBe("2 of 9 answers right · 1 wrong · 1 didn't know");

    await expectNoAxe(container);
  });
});

describe("Stations", () => {
  it("maps ticks to stations", () => {
    expect([0, 1, 2, 3, 4, 5, 6, 7, 8].map(stationStep)).toEqual([0, 0, 1, 1, 2, 2, 3, 3, 4]);
  });

  it("moves the cabin and announces progress", async () => {
    const { container } = render(<Stations />);
    const boxes = screen.getAllByRole("checkbox");
    expect(boxes).toHaveLength(8);
    expect(document.getElementById("st-label")!.textContent).toBe("Valley station");
    expect(document.getElementById("cabin")!.getAttribute("transform")).toBe("translate(20 108)");

    fireEvent.click(boxes[0]);
    fireEvent.click(boxes[1]);
    flush();
    expect(document.getElementById("st-score")!.textContent).toBe("2");
    expect(document.getElementById("st-label")!.textContent).toBe("Station 2");
    expect(document.getElementById("cabin")!.getAttribute("transform")).toBe("translate(160 84.5)");
    expect(status()).toBe("2 of 8. Station 2.");

    boxes.slice(2).forEach((b) => fireEvent.click(b));
    flush();
    expect(document.getElementById("st-label")!.textContent).toBe("Summit");
    expect(document.getElementById("cabin")!.getAttribute("transform")).toBe("translate(580 14)");
    expect(status()).toBe("8 of 8. Summit.");

    fireEvent.click(boxes[0]);
    flush();
    expect(status()).toBe("7 of 8. Station 4.");

    await expectNoAxe(container);
  });
});

describe("CopilotAndLogs", () => {
  const renderIt = () => render(<CopilotAndLogs copilotIntro={<p>Copilot intro</p>} logsIntro={<p>Logs intro</p>} />);
  const logItems = () => Array.from(document.querySelectorAll("#audit-log > li"));

  it("confirms the gear block, logs it and focuses the resolved card", async () => {
    const { container } = renderIt();
    expect(logItems()).toHaveLength(3);
    const card = document.getElementById("confirm-gear")!;
    const confirm = card.querySelector<HTMLButtonElement>(".rh-confirm")!;
    fireEvent.click(confirm);
    expect(confirm.textContent).toBe("Confirming…");
    expect(confirm.disabled).toBe(true);
    expect(card.querySelector<HTMLButtonElement>(".rh-cancel")!.disabled).toBe(true);

    flush(600);
    const done = document.getElementById("confirm-gear")!;
    expect(done.textContent).toBe("✓ block_gear_for_maintenance done. Helmet #KH-08 is out of service until 22 Dec. See the log below.");
    expect(document.activeElement).toBe(done);
    expect(logItems()).toHaveLength(4);
    expect(logItems()[0].textContent).toContain("block_gear_for_maintenance · Helmet Kids S #KH-08 · confirmed by Marc (Desk Manager)");
    expect(logItems()[0].querySelector("button")).toBeNull(); // not reversible
    flush();
    expect(status()).toBe("block_gear_for_maintenance done. Helmet #KH-08 is out of service until 22 Dec.");

    await expectNoAxe(container);
  });

  it("cancels a card without changing anything", () => {
    renderIt();
    fireEvent.click(document.getElementById("confirm-move")!.querySelector(".rh-cancel")!);
    const card = document.getElementById("confirm-move")!;
    expect(card.textContent).toBe("Cancelled reschedule_session. Nothing changed.");
    expect(document.activeElement).toBe(card);
    expect(logItems()).toHaveLength(3);
    flush();
    expect(status()).toBe("Cancelled reschedule_session. Nothing changed.");
  });

  it("undoes the reschedule as its own log row", async () => {
    const { container } = renderIt();
    fireEvent.click(document.getElementById("confirm-move")!.querySelector(".rh-confirm")!);
    flush(600);
    expect(document.getElementById("confirm-move")!.textContent).toContain("Private moved to 12:30–15:30.");
    const undo = screen.getByRole("button", { name: "Undo" });
    fireEvent.click(undo);
    expect(screen.queryByRole("button", { name: "Undo" })).toBeNull();
    const card = document.getElementById("confirm-move")!;
    expect(card.textContent).toContain("Undone reschedule_session. The private is back at 09:30.");
    expect(document.activeElement).toBe(card);
    expect(logItems()).toHaveLength(5);
    expect(logItems()[0].textContent).toBe("08:21StaffUndo · reschedule_session reversed · Private back at 09:30");
    expect(logItems()[1].textContent).toContain("reschedule_session · Private · 3 h → 12:30–15:30");
    flush();
    expect(status()).toBe("Undone. The private is back at 09:30, and the undo is logged.");

    await expectNoAxe(container);
  });
});

describe("McpToken", () => {
  it("revokes the token once", async () => {
    const { container } = render(<McpToken />);
    const btn = screen.getByRole("button", { name: "Simulate revoking the token" }) as HTMLButtonElement;
    expect(document.getElementById("token-state")!.textContent).toBe("Active");
    fireEvent.click(btn);
    expect(document.getElementById("token-state")!.textContent).toBe("Revoked");
    expect(btn.disabled).toBe(true);
    expect(btn.textContent).toBe("Token revoked");
    expect(document.getElementById("mcp-transcript")!.textContent).toContain("RidgeHQ: token revoked. This assistant can no longer read your account.");
    flush();
    expect(status()).toBe("Token revoked. The assistant can no longer read your account.");

    await expectNoAxe(container);
  });
});

describe("FactsChecklist", () => {
  it("counts published facts and prints", async () => {
    const print = jest.fn();
    window.print = print;
    const { container } = render(<FactsChecklist intro={<h2>Facts</h2>} />);
    const boxes = screen.getAllByRole("checkbox");
    expect(boxes).toHaveLength(9);
    fireEvent.click(boxes[0]);
    fireEvent.click(boxes[8]);
    flush();
    expect(document.getElementById("fact-count")!.textContent).toBe("2");
    expect(status()).toBe("2 of 9 published.");
    fireEvent.click(screen.getByRole("button", { name: "Print checklist" }));
    expect(print).toHaveBeenCalled();

    await expectNoAxe(container);
  });
});
