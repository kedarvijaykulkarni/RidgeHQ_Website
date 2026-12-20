/** @jest-environment jsdom */
import { fireEvent, render, screen } from "@testing-library/react";
import type { BlogCardData } from "../../lib/blogCards";
import { BlogBrowser } from "./BlogBrowser";

const post = (slug: string, title: string, pillar: BlogCardData["pillar"], industry: string): BlogCardData => ({
  slug, title, pillar, industry, excerpt: "", date: "2026-11-15", readingTime: "2 min read", cover: { kind: "rows" },
});
const POSTS = [
  post("a", "Surf school waivers", "Operations", "Surf Schools"),
  post("b", "Ski school waivers", "Operations", "Ski Schools"),
  post("c", "Flat pricing", "Business Economics", "Surf Schools"),
];
const count = () => screen.getByRole("status").textContent;
const search = (value: string) => fireEvent.change(screen.getByLabelText("Search articles"), { target: { value } });

describe("BlogBrowser", () => {
  beforeEach(() => {
    render(<BlogBrowser posts={POSTS} />);
  });

  it("searches titles and industries and announces the count", () => {
    expect(count()).toBe("3 articles");
    search("surf WAIVERS");
    expect(count()).toBe("1 article");
    expect(screen.getAllByRole("heading", { level: 3 }).map((h) => h.textContent)).toEqual(["Surf school waivers"]);
  });

  it("filters by subject with native buttons, together with the search", () => {
    const operations = screen.getByRole("button", { name: /Operations/ });
    expect(operations.tagName).toBe("BUTTON");
    expect(operations.getAttribute("aria-pressed")).toBe("false");
    fireEvent.click(operations);
    expect(operations.getAttribute("aria-pressed")).toBe("true");
    expect(count()).toBe("2 articles");
    search("ski");
    expect(count()).toBe("1 article");
  });

  it("says so when nothing matches", () => {
    search("zeppelin");
    expect(count()).toBe("0 articles");
    expect(screen.getByText(/No articles match/)).toBeTruthy();
  });
});
