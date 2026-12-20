/** @jest-environment jsdom */
import { announce } from "./rh";

const region = () => document.getElementById("rh-status")?.textContent;

describe("announce", () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  it("speaks only the newest of two quick messages", () => {
    announce("first");
    announce("second");
    jest.advanceTimersByTime(50);
    expect(region()).toBe("second");
  });

  it("drops a pending message when the page changes first", () => {
    window.history.pushState({}, "", "/solutions/ski-schools/playbook");
    announce("stale");
    window.history.pushState({}, "", "/pricing");
    jest.advanceTimersByTime(50);
    expect(region()).toBe("");
  });
});
