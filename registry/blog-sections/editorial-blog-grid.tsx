"use client";

import React, { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface EditorialBlogGridProps {
  variant?: "light-cards" | "dark-modern" | "featured-split";
  className?: string;
}

const POSTS = [
  {
    title: "Building Keyboard-First Menus & Popovers",
    cat: "Engineering",
    date: "Dec 2026",
    read: "5 min",
    excerpt: "How focus management, Escape handlers, and ARIA roles work harmoniously in React 19.",
  },
  {
    title: "Tailwind v4 Token Patterns for Multi-Theme UI",
    cat: "Design",
    date: "Dec 2026",
    read: "4 min",
    excerpt: "Structuring light and dark stage surfaces cleanly using CSS custom properties.",
  },
  {
    title: "Designing Complete Website Templates Without Bloat",
    cat: "Architecture",
    date: "Nov 2026",
    read: "7 min",
    excerpt: "Composing navbars, heroes, pricing toggles, and drawers from single-responsibility blocks.",
  },
];

export function EditorialBlogGrid({
  variant = "light-cards",
  className,
}: EditorialBlogGridProps) {
  const [filter, setFilter] = useState("All");
  const dark = variant === "dark-modern";
  const visible = filter === "All" ? POSTS : POSTS.filter((p) => p.cat === filter);

  return (
    <section
      aria-label="Blog articles"
      className={cn(
        "w-full space-y-6 rounded-3xl border p-6 sm:p-10",
        dark ? "border-white/10 bg-zinc-950 text-white" : "border-zinc-200 bg-white text-zinc-950",
        className,
      )}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-teal-600">Developer Journal</p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight">Insights &amp; Release Notes</h2>
        </div>

        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter blog categories">
          {["All", "Engineering", "Design", "Architecture"].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={cn(
                "rounded-full border px-3 py-1 text-xs font-medium transition-colors",
                filter === cat
                  ? dark
                    ? "border-white bg-white text-zinc-950"
                    : "border-zinc-950 bg-zinc-950 text-white"
                  : dark
                    ? "border-white/15 text-zinc-300 hover:bg-white/10"
                    : "border-zinc-200 text-zinc-600 hover:bg-zinc-50",
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {visible.map((post) => (
          <article
            key={post.title}
            className={cn(
              "flex flex-col justify-between rounded-2xl border p-5 transition-all hover:-translate-y-0.5",
              dark ? "border-white/10 bg-white/5" : "border-zinc-200 bg-zinc-50/60 hover:bg-white hover:shadow-sm",
            )}
          >
            <div>
              <div className="flex items-center justify-between text-[11px] font-mono">
                <span className="text-teal-500">{post.cat}</span>
                <span className={dark ? "text-zinc-400" : "text-zinc-500"}>{post.date} · {post.read}</span>
              </div>
              <h3 className="mt-3 text-base font-semibold tracking-tight">{post.title}</h3>
              <p className={cn("mt-2 text-xs leading-relaxed", dark ? "text-zinc-300" : "text-zinc-600")}>
                {post.excerpt}
              </p>
            </div>
            <span className="mt-5 inline-flex items-center gap-1 text-xs font-semibold">
              Read article <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </article>
        ))}
      </div>
    </section>
  );
}
