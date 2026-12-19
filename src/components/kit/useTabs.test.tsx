/** @jest-environment jsdom */
import { fireEvent, render, screen } from "@testing-library/react";
import { useTabs } from "./useTabs";

const IDS = ["a", "b", "c"] as const;
function Demo() {
  const t = useTabs(IDS, "a", "demo");
  return (
    <>
      <div role="tablist" aria-label="Demo">
        {IDS.map((id) => (
          <button key={id} {...t.tabProps(id)}>
            Tab {id}
          </button>
        ))}
      </div>
      {IDS.map((id) => (
        <div key={id} {...t.panelProps(id)}>
          Panel {id}
        </div>
      ))}
    </>
  );
}

it("selects on click and moves with Arrow/Home/End, roving tabindex", () => {
  render(<Demo />);
  const tab = (id: string) => screen.getByRole("tab", { name: `Tab ${id}` });
  expect(tab("a").getAttribute("aria-selected")).toBe("true");
  expect(tab("b").tabIndex).toBe(-1);
  fireEvent.click(tab("b"));
  expect((screen.getByText("Panel b") as HTMLElement).hidden).toBe(false);
  expect((screen.getByText("Panel a") as HTMLElement).hidden).toBe(true);
  fireEvent.keyDown(tab("b"), { key: "ArrowRight" });
  expect(document.activeElement).toBe(tab("c"));
  fireEvent.keyDown(tab("c"), { key: "ArrowRight" });
  expect(document.activeElement).toBe(tab("a"));
  fireEvent.keyDown(tab("a"), { key: "ArrowLeft" });
  expect(document.activeElement).toBe(tab("c"));
  fireEvent.keyDown(tab("c"), { key: "Home" });
  expect(tab("a").getAttribute("aria-selected")).toBe("true");
  fireEvent.keyDown(tab("a"), { key: "End" });
  expect(tab("c").tabIndex).toBe(0);
});
