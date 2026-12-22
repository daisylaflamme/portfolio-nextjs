import { expect, test } from "@playwright/test";
import { blogPath, blogPosts, blogTopics } from "../src/data/blog";
import { blockingViolations } from "./helpers";
import { PAGES } from "../src/lib/seo";

test("blog index features the latest post and lists every post once", async ({ page }) => {
  await page.goto(PAGES.blog.path);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(PAGES.blog.title);
  const latest = page.getByRole("region", { name: "Latest post" });
  await expect(latest.getByRole("heading", { level: 3, name: blogPosts[0].title })).toBeVisible();
  const all = page.getByRole("region", { name: "All posts" });
  await expect(all.getByRole("article")).toHaveCount(blogPosts.length - 1);
  for (const post of blogPosts) {
    await expect(page.getByRole("link", { name: post.title, exact: true })).toHaveCount(1);
  }
  // The latest post's image is the LCP image and loads.
  const hero = latest.locator("img").first();
  await expect.poll(() => hero.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
});

test("a whole card opens its post", async ({ page }) => {
  const post = blogPosts[1];
  await page.goto(PAGES.blog.path);
  const card = page.getByRole("article").filter({ has: page.getByRole("link", { name: post.title, exact: true }) });
  // Click the image area, not the title: the title link stretches over the whole card.
  await card.click({ position: { x: 24, y: 24 } });
  await expect(page).toHaveURL(blogPath(post.slug));
});

test("topic chips filter the grid and announce the count", async ({ page }) => {
  const { topic, count } = blogTopics()[0];
  await page.goto(PAGES.blog.path);
  const all = page.getByRole("region", { name: "All posts" });
  const chips = all.getByRole("group", { name: "Filter posts by topic" });
  await expect(chips.getByRole("button", { name: "All", exact: true })).toHaveAttribute("aria-pressed", "true");

  const chip = chips.getByRole("button", { name: new RegExp(`^${topic}`) });
  await chip.click();
  await expect(chip).toHaveAttribute("aria-pressed", "true");
  await expect(chips.getByRole("button", { name: "All", exact: true })).toHaveAttribute("aria-pressed", "false");
  await expect(all.getByText(`${count} ${count === 1 ? "post" : "posts"} in ${topic}`)).toBeVisible();
  const cards = all.getByRole("article");
  await expect(cards).toHaveCount(count);
  for (const post of blogPosts.filter((p) => p.kicker === topic)) {
    await expect(all.getByRole("link", { name: post.title, exact: true })).toBeVisible();
  }
  expect(await blockingViolations(page)).toEqual([]);

  await chips.getByRole("button", { name: "All", exact: true }).click();
  await expect(cards).toHaveCount(blogPosts.length - 1);
});

test("the blog index has Blog JSON-LD with every post", async ({ page }) => {
  await page.goto(PAGES.blog.path);
  const json = await page.locator('script[type="application/ld+json"]').first().textContent();
  const data = JSON.parse(json ?? "{}") as { "@type": string; blogPost: { headline: string }[] };
  expect(data["@type"]).toBe("Blog");
  expect(data.blogPost.map((p) => p.headline)).toEqual(blogPosts.map((p) => p.title));
});

const withCode = blogPosts.find((p) => p.body.some((block) => block.type === "code")) ?? blogPosts[0];

test("a post has the title, breadcrumb and a code sample", async ({ page }) => {
  const post = withCode;
  await page.goto(blogPath(post.slug));
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(post.title);
  const crumbs = page.getByRole("navigation", { name: "Breadcrumb" });
  await expect(crumbs.getByRole("link", { name: PAGES.blog.title })).toHaveAttribute("href", PAGES.blog.path);
  await expect(page.locator("pre code").first()).toBeVisible();
});

test("code samples are named regions labelled by their caption", async ({ page }) => {
  const post = withCode;
  const first = post.body.find((block) => block.type === "code");
  await page.goto(blogPath(post.slug));
  await expect(page.getByRole("region", { name: first?.type === "code" ? first.caption : "" })).toBeVisible();
});

test("a note is an article in Open Graph", async ({ page }) => {
  const post = blogPosts[0];
  await page.goto(blogPath(post.slug));
  await expect(page.locator('meta[property="og:type"]')).toHaveAttribute("content", "article");
  await expect(page.locator('meta[property="article:published_time"]')).toHaveAttribute("content", new RegExp(`^${post.date}`));
  await expect(page.locator('meta[property="og:image"]').first()).toHaveAttribute("content", /\.webp$/);
});

test("the dashboards note links to Larry's Stores", async ({ page }) => {
  const post = blogPosts.find((p) => p.body.some((block) => block.type === "p" && block.link));
  const block = post?.body.find((b) => b.type === "p" && b.link);
  if (!post || block?.type !== "p" || !block.link) throw new Error("no post with a link");
  await page.goto(blogPath(post.slug));
  await expect(page.getByRole("link", { name: block.link.label })).toHaveAttribute("href", block.link.href);
});

test("the Webflow note: summary on the index, bold leads and where it was learned", async ({ page }) => {
  const post = blogPosts.find((p) => p.source);
  if (!post?.source || !post.summary) throw new Error("no post with a source and summary");
  await page.goto(PAGES.blog.path);
  await expect(page.getByText(post.summary)).toBeVisible();
  await page.goto(blogPath(post.slug));
  const firstLead = post.body.find((b) => b.type === "p" && b.lead);
  if (firstLead?.type !== "p" || !firstLead.lead) throw new Error("no lead");
  await expect(page.locator("article strong").first()).toHaveText(firstLead.lead);
  const source = page.getByRole("link", { name: post.source.label });
  await expect(source).toHaveAttribute("href", post.source.href ?? "");
  await expect(source).toHaveAttribute("target", "_blank");
});

test("a figure loads with its alt text and caption, and external links open in a new tab", async ({ page }) => {
  const post = blogPosts.find((p) => p.body.some((block) => block.type === "figure"));
  const figure = post?.body.find((b) => b.type === "figure");
  if (!post || figure?.type !== "figure") throw new Error("no post with a figure");
  await page.goto(blogPath(post.slug));
  const image = page.getByRole("img", { name: figure.alt });
  await expect(image).toBeVisible();
  await expect.poll(() => image.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  await expect(page.getByText(figure.caption)).toBeVisible();
  const external = post.body.find((b) => b.type === "p" && b.link?.href.startsWith("https://"));
  if (external?.type === "p" && external.link) {
    await expect(page.getByRole("link", { name: external.link.label })).toHaveAttribute("target", "_blank");
  }
});
