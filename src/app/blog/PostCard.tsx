import Link from "next/link";
import type { BlogCard } from "@/data/types";
import PostCover from "./PostCover";

/** Grid columns: 1 on phones, 2 from sm, 3 from lg, inside the page's max-w-6xl. */
const CARD_SIZES = "(min-width: 1152px) 360px, (min-width: 1024px) 31vw, (min-width: 640px) 46vw, calc(100vw - 2rem)";

/** Shared look for the whole-card link: the title link stretches over the card, and the card shows its focus ring. */
export const CARD_FRAME =
  "group relative flex overflow-hidden rounded-2xl border border-line bg-surface transition-colors hover:border-field has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-accent";
export const STRETCHED_LINK =
  "after:absolute after:inset-0 after:content-[''] focus-visible:outline-none underline decoration-transparent underline-offset-4 group-hover:decoration-accent";

export function PostMeta({ card, label }: { card: BlogCard; label?: string }) {
  return (
    <p className="font-mono text-[13px] text-accent">
      {label ? `${label} · ` : ""}
      {card.kicker} · <time dateTime={card.date}>{card.dateLabel}</time>
    </p>
  );
}

/** Visual cue only: the title is the link, so this is hidden from assistive tech. */
export function ReadMore({ className = "mt-auto pt-4" }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`${className} font-mono text-[14px] text-accent`}>
      read post <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
    </span>
  );
}

/** One post in the grid: the whole card opens the post. */
export default function PostCard({ card }: { card: BlogCard }) {
  return (
    <article className={`${CARD_FRAME} h-full flex-col`}>
      <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-img">
        <PostCover card={card} sizes={CARD_SIZES} />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <PostMeta card={card} />
        <h3 className="font-display mt-2 text-lg leading-snug font-semibold text-balance text-fg">
          <Link href={card.href} className={STRETCHED_LINK}>
            {card.title}
          </Link>
        </h3>
        <p className="mt-2 text-[15px] leading-6 text-body">{card.summary}</p>
        <ReadMore />
      </div>
    </article>
  );
}
