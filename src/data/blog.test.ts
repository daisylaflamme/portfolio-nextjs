import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, it } from "node:test";
import { BLOG_POST_PRIORITY, PAGES, jsonLdHtml } from "../lib/seo.ts";
import {
  blogCard,
  blogPath,
  blogPosts,
  blogTopics,
  formatPostDate,
  getPost,
  headingIds,
  isExternal,
  postCover,
} from "./blog.ts";
import type { BlogBlock } from "./types.ts";

describe("blog posts", () => {
  it("has unique slugs and seven posts", () => {
    const slugs = blogPosts.map((post) => post.slug);
    assert.equal(slugs.length, 7);
    assert.equal(new Set(slugs).size, slugs.length);
  });

  it("every post has a title, date, description and body", () => {
    for (const post of blogPosts) {
      assert.match(post.date, /^\d{4}-\d{2}-\d{2}$/);
      assert.ok(post.title.length > 10);
      assert.ok(post.description.length > 40);
      assert.ok(post.body.some((block) => block.type === "h2"));
      assert.equal(getPost(post.slug)?.slug, post.slug);
      assert.equal(blogPath(post.slug), `/blog/${post.slug}`);
    }
  });

  it("is sorted newest first, one note per date, and the Webflow note is Nov 15, 2026", () => {
    const dates = blogPosts.map((post) => post.date);
    assert.deepEqual(dates, [...dates].sort().reverse());
    assert.equal(new Set(dates).size, dates.length);
    assert.equal(getPost("webflow-through-a-react-angular-developers-eyes")?.date, "2026-11-15");
  });

  it("unknown slugs are missing", () => {
    assert.equal(getPost("not-a-post"), undefined);
  });

  it("never uses the dashboard's old name", () => {
    const text = JSON.stringify(blogPosts);
    assert.doesNotMatch(text, /Larry[’']s Secret/);
  });

  it("links point at real pages or https sites", () => {
    const paths = new Set(Object.values(PAGES).map((page) => page.path));
    for (const post of blogPosts) {
      for (const block of post.body) {
        if (block.type !== "p" || !block.link) continue;
        const { href } = block.link;
        if (isExternal(href)) assert.doesNotThrow(() => new URL(href), href);
        // A site link may add a query string (?project= opens a case study) or a #section.
        else assert.ok(paths.has(href.split(/[?#]/)[0]), href);
      }
    }
  });

  it("figures are WebP files under public/ with alt text and a size", () => {
    for (const post of blogPosts) {
      for (const block of post.body) {
        if (block.type !== "figure") continue;
        // Blog images live in /images/blog/; a post may also reuse a Work image, e.g. /images/archive/prototypes/.
        assert.match(block.src, /^\/images\/(blog|archive\/[a-z0-9-]+)\/[a-z0-9-]+\.webp$/);
        assert.ok(existsSync(join("public", block.src)), block.src);
        if (block.srcLight) {
          assert.match(block.srcLight, /^\/images\/blog\/[a-z0-9-]+\.webp$/);
          assert.ok(existsSync(join("public", block.srcLight)), block.srcLight);
        }
        assert.ok(block.alt.length > 20 && block.caption.length > 0, block.src);
        assert.ok(block.width > 0 && block.height > 0, block.src);
      }
    }
  });

  it("every post has a card image or a generated cover, never both", () => {
    for (const post of blogPosts) {
      const cover = postCover(post);
      assert.ok(Boolean(cover) !== Boolean(post.coverGlyph), post.slug);
      if (post.coverSrc) assert.equal(cover?.src, post.coverSrc, `${post.slug}: coverSrc must be one of its figures`);
      if (cover) assert.ok(existsSync(join("public", cover.src)), cover.src);
    }
  });

  it("cards carry the index data: path, readable date and summary", () => {
    const post = blogPosts[0];
    const card = blogCard(post);
    assert.equal(card.href, blogPath(post.slug));
    assert.equal(card.dateLabel, formatPostDate(post.date));
    assert.equal(card.summary, post.summary ?? post.description);
    // Plain data, so it can be passed to the client grid.
    assert.deepEqual(JSON.parse(JSON.stringify(card)), card);
  });

  it("topics list each kicker once, A to Z, and their counts add up to every post", () => {
    const topics = blogTopics();
    const names = topics.map((t) => t.topic);
    assert.deepEqual(names, [...new Set(blogPosts.map((p) => p.kicker))].sort((a, b) => a.localeCompare(b)));
    assert.equal(
      topics.reduce((sum, t) => sum + t.count, 0),
      blogPosts.length,
    );
  });

  it("heading ids are unique within each post", () => {
    for (const post of blogPosts) {
      const ids = [...headingIds(post.body).values()];
      assert.equal(new Set(ids).size, ids.length, post.slug);
    }
  });
});

describe("headingIds", () => {
  it("slugs the text, numbers repeats and never returns an empty id", () => {
    const blocks: BlogBlock[] = [
      { type: "h2", text: "Summary" },
      { type: "p", text: "…" },
      { type: "h2", text: "Summary" },
      { type: "h2", text: "—" },
      { type: "h2", text: "Forms, routing, CSS" },
    ];
    assert.deepEqual([...headingIds(blocks)], [
      [0, "summary"],
      [2, "summary-2"],
      [3, "section"],
      [4, "forms-routing-css"],
    ]);
  });
});

describe("formatPostDate", () => {
  it("formats the ISO date in UTC", () => {
    assert.equal(formatPostDate("2026-11-17"), "November 17, 2026");
  });
});

describe("blog SEO helpers", () => {
  it("post priority sits below the blog index", () => {
    assert.ok(BLOG_POST_PRIORITY < PAGES.blog.priority);
    assert.ok(BLOG_POST_PRIORITY > 0);
  });

  it("jsonLdHtml escapes < so a title can't close the script tag", () => {
    const html = jsonLdHtml({ headline: "</script><b>x</b>" });
    assert.ok(!html.includes("<"));
    assert.deepEqual(JSON.parse(html), { headline: "</script><b>x</b>" });
  });
});
