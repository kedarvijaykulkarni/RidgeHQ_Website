describe("loadBlogPosts pillar validation", () => {
  const validFrontmatter = [
    "---",
    'title: "Test Post"',
    'excerpt: "A test post."',
    'publishedAt: "2026-01-01"',
    "pillar: {{PILLAR}}",
    "---",
    "Body content.",
  ].join("\n");

  function loadWithPillar(pillarLine: string) {
    jest.resetModules();
    jest.doMock("node:fs", () => ({
      readdirSync: () => ["test-post.md"],
      readFileSync: () => validFrontmatter.replace("{{PILLAR}}", pillarLine),
    }));
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    return require("./blog");
  }

  afterEach(() => {
    jest.dontMock("node:fs");
  });

  it("loads a post with a valid pillar", () => {
    const { blogPosts } = loadWithPillar('"Operations"');
    expect(blogPosts[0].pillar).toBe("Operations");
  });

  it("throws for a post with an invalid pillar value", () => {
    expect(() => loadWithPillar('"Technolgy"')).toThrow(/invalid pillar/i);
  });
});

describe("loadBlogPosts video frontmatter", () => {
  function loadWithVideo(uploadDateLine: string) {
    const raw = [
      "---",
      'title: "Test Post"',
      'excerpt: "A test post."',
      'publishedAt: "2026-01-01"',
      'pillar: "Operations"',
      "video:",
      '  youtubeId: "abc123"',
      '  title: "Video title"',
      '  description: "Video description."',
      `  uploadDate: ${uploadDateLine}`,
      "  durationSeconds: 49",
      "---",
      "Body content.",
    ].join("\n");
    jest.resetModules();
    jest.doMock("node:fs", () => ({
      readdirSync: () => ["test-post.md"],
      readFileSync: () => raw,
    }));
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    return require("./blog");
  }

  afterEach(() => {
    jest.dontMock("node:fs");
  });

  it("loads a post's video with YouTube's exact upload timestamp", () => {
    const { blogPosts } = loadWithVideo('"2026-10-10T22:46:31-07:00"');
    expect(blogPosts[0].video).toEqual({
      youtubeId: "abc123",
      title: "Video title",
      description: "Video description.",
      uploadDate: "2026-10-10T22:46:31-07:00",
      durationSeconds: 49,
    });
  });

  it("throws for an unquoted uploadDate, which YAML would turn into a Date", () => {
    expect(() => loadWithVideo("2026-10-10T22:46:31-07:00")).toThrow(/video\.uploadDate/);
  });
});

describe("published blog post dates", () => {
  // An unquoted YAML date parses as a Date object and stringifies as
  // "Tue Oct 06 ...", which then leaks into the sitemap's <lastmod>.
  it("are all ISO YYYY-MM-DD strings", () => {
    jest.resetModules();
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const { blogPosts } = require("./blog") as typeof import("./blog");
    expect(blogPosts.length).toBeGreaterThan(0);
    for (const post of blogPosts) {
      expect(post.publishedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      if (post.updatedAt) expect(post.updatedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });
});

describe("loadBlogPosts draft with a video not yet uploaded", () => {
  function loadWithPendingVideo(draftLine: string) {
    const raw = [
      "---",
      'title: "Test Post"',
      'excerpt: "A test post."',
      'publishedAt: "2026-01-01"',
      'pillar: "Operations"',
      draftLine,
      "video:",
      '  youtubeId: ""',
      '  title: "Video title"',
      '  description: "Video description."',
      '  uploadDate: ""',
      '  durationSeconds: ""',
      "---",
      "Body content.",
    ].join("\n");
    jest.resetModules();
    jest.doMock("node:fs", () => ({
      readdirSync: () => ["test-post.md"],
      readFileSync: () => raw,
    }));
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    return require("./blog");
  }

  afterEach(() => {
    jest.dontMock("node:fs");
  });

  it("loads the draft without its video instead of failing", () => {
    const { blogPosts } = loadWithPendingVideo("draft: true");
    expect(blogPosts[0].draft).toBe(true);
    expect(blogPosts[0].video).toBeUndefined();
  });

  it("still throws when a published post's video is incomplete", () => {
    expect(() => loadWithPendingVideo("draft: false")).toThrow(/video\.youtubeId/);
  });
});

describe("published blog post SEO", () => {
  jest.resetModules();
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const { blogPosts } = require("./blog") as typeof import("./blog");
  const published = blogPosts.filter((post) => !post.draft);

  // The root title template appends " | RidgeHQ App"; Google truncates near 60.
  it("have a search title of at most 60 characters including the suffix", () => {
    for (const post of published) {
      const title = `${post.seoTitle ?? post.title} | RidgeHQ App`;
      expect({ slug: post.slug, length: title.length }).toEqual({
        slug: post.slug,
        length: Math.min(title.length, 60),
      });
    }
  });

  it("have a meta description of at most 160 characters", () => {
    const long = published.filter((post) => post.excerpt.length > 160).map((post) => `${post.slug} (${post.excerpt.length})`);
    expect(long).toEqual([]);
  });

  // The post page renders the title as the only H1; a "# " line in the body
  // would add a second one.
  it("have no H1 heading in the Markdown body", () => {
    for (const post of published) {
      expect({ slug: post.slug, h1: /^# /m.test(post.content) }).toEqual({
        slug: post.slug,
        h1: false,
      });
    }
  });
});

describe("loadBlogPosts industries", () => {
  function loadWith(extraFrontmatter: string[], body: string) {
    const raw = [
      "---",
      'title: "Test Post"',
      'excerpt: "A test post."',
      'publishedAt: "2026-01-01"',
      'pillar: "Operations"',
      ...extraFrontmatter,
      "---",
      body,
    ].join("\n");
    jest.resetModules();
    jest.doMock("node:fs", () => ({
      readdirSync: () => ["test-post.md"],
      readFileSync: () => raw,
    }));
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    return require("./blog");
  }

  afterEach(() => {
    jest.dontMock("node:fs");
  });

  it("derives industries from links to /solutions pages, relative or absolute, once each", () => {
    const { blogPosts, postsForIndustry } = loadWith(
      [],
      "See [dive centers](/solutions/dive-centers) and [resorts](https://www.ridgehq.app/solutions/dive-resorts#faq). Again: [dive](/solutions/dive-centers/).",
    );
    expect(blogPosts[0].industries).toEqual(["dive-centers", "dive-resorts"]);
    expect(postsForIndustry("dive-resorts").map((p: { slug: string }) => p.slug)).toEqual(["test-post"]);
    expect(postsForIndustry("ski-schools")).toEqual([]);
  });

  it("uses the industries frontmatter list when present", () => {
    const { blogPosts } = loadWith(["industries:", "  - ski-schools"], "Links [here](/solutions/dive-centers).");
    expect(blogPosts[0].industries).toEqual(["ski-schools"]);
  });

  it("throws when industries is not a list of strings", () => {
    expect(() => loadWith(['industries: "ski-schools"'], "Body.")).toThrow(/industries/);
  });
});

describe("published blog post industries", () => {
  it("only name industries that have a /solutions page", () => {
    jest.resetModules();
    /* eslint-disable @typescript-eslint/no-require-imports */
    const { blogPosts } = require("./blog") as typeof import("./blog");
    const { verticals } = require("./verticals") as typeof import("./verticals");
    /* eslint-enable @typescript-eslint/no-require-imports */
    const known = new Set(verticals.map((v) => v.slug));
    const unknown = blogPosts.flatMap((p) => p.industries.filter((i) => !known.has(i)).map((i) => `${p.slug}: ${i}`));
    expect(unknown).toEqual([]);
  });

  it("put at least one post on most industry pages", () => {
    jest.resetModules();
    /* eslint-disable @typescript-eslint/no-require-imports */
    const { postsForIndustry } = require("./blog") as typeof import("./blog");
    const { verticals } = require("./verticals") as typeof import("./verticals");
    /* eslint-enable @typescript-eslint/no-require-imports */
    const withPosts = verticals.filter((v) => postsForIndustry(v.slug).length > 0).length;
    expect(withPosts).toBeGreaterThanOrEqual(11);
  });
});
