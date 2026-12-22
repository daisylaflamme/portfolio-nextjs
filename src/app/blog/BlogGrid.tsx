"use client";

import { useId, useState } from "react";
import type { BlogCard } from "@/data/types";
import PostCard from "./PostCard";

interface BlogGridProps {
  /** Every post, newest first. */
  cards: readonly BlogCard[];
  /** Each kicker once, A to Z. */
  topics: readonly { topic: string; count: number }[];
}

function countLabel(n: number, topic: string | null): string {
  const posts = `${n} ${n === 1 ? "post" : "posts"}`;
  return topic ? `${posts} in ${topic}` : posts;
}

/**
 * "All posts": topic chips (single choice, toggle buttons) over a responsive card grid.
 * With "All", the newest post is left out because it's featured above; a topic shows every
 * match. The server renders the "All" state, so every post link is in the HTML without JavaScript.
 */
export default function BlogGrid({ cards, topics }: BlogGridProps) {
  const id = useId();
  const [topic, setTopic] = useState<string | null>(null);
  const shown = topic ? cards.filter((card) => card.kicker === topic) : cards.slice(1);

  const chip = (label: string, value: string | null, count?: number) => {
    const pressed = topic === value;
    return (
      <li key={label}>
        <button
          type="button"
          aria-pressed={pressed}
          onClick={() => setTopic(value)}
          className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors ${
            pressed ? "border-fg bg-fg text-bg" : "border-field bg-surface text-fg hover:border-fg"
          }`}
        >
          {label}
          {count === undefined ? null : (
            <span className={`font-mono text-xs ${pressed ? "text-bg" : "text-muted"}`}>
              <span className="sr-only">, </span>
              {count}
            </span>
          )}
        </button>
      </li>
    );
  };

  return (
    <section aria-labelledby={`${id}-heading`} className="mt-14">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 id={`${id}-heading`} className="font-display text-2xl font-semibold text-fg">
          All posts
        </h2>
        <p aria-live="polite" className="font-mono text-[13px] text-muted">
          {countLabel(shown.length, topic)}
        </p>
      </div>
      <div role="group" aria-labelledby={`${id}-filter`} className="mt-4">
        <p id={`${id}-filter`} className="sr-only">
          Filter posts by topic
        </p>
        <ul className="flex flex-wrap gap-2">
          {chip("All", null)}
          {topics.map((t) => chip(t.topic, t.topic, t.count))}
        </ul>
      </div>
      <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((card) => (
          <li key={card.slug} className="min-w-0">
            <PostCard card={card} />
          </li>
        ))}
      </ul>
    </section>
  );
}
