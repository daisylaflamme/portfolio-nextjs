import Image from "next/image";
import type { BlogCard } from "@/data/types";

interface PostCoverProps {
  card: BlogCard;
  /** next/image sizes for the frame this cover fills. */
  sizes: string;
  /** Only the page's LCP image (the latest post) is priority. */
  priority?: boolean;
}

/**
 * A card's picture: the post's figure, or a generated cover with its glyph when it has none.
 * Decorative here (alt=""), because the card's title link already names the post; the full
 * description stays on the figure in the post itself. Fills a positioned parent.
 */
export default function PostCover({ card, sizes, priority = false }: PostCoverProps) {
  const { cover } = card;
  if (cover) {
    const imageClass =
      "object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]";
    return (
      <>
        {/* With a light version, CSS shows one image per theme (as in BlogBody). */}
        <Image
          src={cover.src}
          alt=""
          fill
          sizes={sizes}
          priority={priority}
          className={`${imageClass} ${cover.srcLight ? "theme-dark-only" : ""}`}
        />
        {cover.srcLight ? (
          <Image src={cover.srcLight} alt="" fill sizes={sizes} className={`${imageClass} theme-light-only`} />
        ) : null}
      </>
    );
  }
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 flex flex-col justify-between bg-surface-2 bg-[radial-gradient(var(--color-line)_1px,transparent_1px)] bg-size-[18px_18px] p-5"
    >
      <span className="font-mono text-[13px] text-muted">{`// ${card.kicker}`}</span>
      <span className="font-mono text-[clamp(2.5rem,6vw,3.5rem)] leading-none font-bold text-accent transition-transform duration-500 group-hover:translate-x-1">
        {card.coverGlyph ?? card.kicker.slice(0, 1)}
      </span>
    </div>
  );
}
