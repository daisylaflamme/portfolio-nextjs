import Link from "next/link";
import type { Metadata } from "next";
import { blogCard, blogPosts, blogTopics } from "@/data/blog";
import { PAGES, SITE_NAME, SITE_URL, jsonLdHtml, pageMetadata } from "@/lib/seo";
import BlogGrid from "./BlogGrid";
import { CARD_FRAME, PostMeta, ReadMore, STRETCHED_LINK } from "./PostCard";
import PostCover from "./PostCover";

export const metadata: Metadata = pageMetadata(PAGES.blog);

export default function BlogIndexPage() {
  const cards = blogPosts.map(blogCard);
  const latest = cards[0];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: `${PAGES.blog.title} | ${SITE_NAME}`,
    description: PAGES.blog.description,
    url: `${SITE_URL}${PAGES.blog.path}`,
    author: { "@type": "Person", name: SITE_NAME, url: SITE_URL },
    blogPost: cards.map((card) => ({
      "@type": "BlogPosting",
      headline: card.title,
      description: card.summary,
      datePublished: card.date,
      url: `${SITE_URL}${card.href}`,
      ...(card.cover ? { image: `${SITE_URL}${card.cover.src}` } : {}),
    })),
  };

  return (
    <main className="mx-auto w-full min-w-0 max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(jsonLd) }} />
      <header className="mb-10">
        <p className="font-mono text-[13px] text-accent">{"// blog"}</p>
        <h1 className="font-display mt-2 text-[clamp(2rem,5vw,3rem)] font-bold tracking-tight text-fg">
          {PAGES.blog.title}
        </h1>
        <p className="mt-3 max-w-xl text-base leading-7 text-body">{PAGES.blog.description}</p>
      </header>

      {latest ? (
        <section aria-labelledby="latest-heading">
          <h2 id="latest-heading" className="sr-only">
            Latest post
          </h2>
          <article className={`${CARD_FRAME} flex-col rounded-3xl md:flex-row`}>
            <div className="relative aspect-[4/3] overflow-hidden border-b border-line bg-img md:aspect-auto md:min-h-[22rem] md:w-1/2 md:border-r md:border-b-0">
              <PostCover
                card={latest}
                sizes="(min-width: 1152px) 552px, (min-width: 768px) 48vw, calc(100vw - 2rem)"
                priority
              />
            </div>
            <div className="flex flex-col justify-center p-6 sm:p-8 md:w-1/2 lg:p-10">
              <PostMeta card={latest} label="Latest" />
              <h3 className="font-display mt-3 text-[clamp(1.5rem,3.2vw,2.125rem)] leading-tight font-bold tracking-tight text-balance text-fg">
                <Link href={latest.href} className={STRETCHED_LINK}>
                  {latest.title}
                </Link>
              </h3>
              <p className="mt-3 text-base leading-7 text-body">{latest.summary}</p>
              <ReadMore className="pt-5" />
            </div>
          </article>
        </section>
      ) : null}

      <BlogGrid cards={cards} topics={blogTopics()} />
    </main>
  );
}
