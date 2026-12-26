"use client";

import React from "react";
import { cn } from "@/lib/utils";

export function MagazineCoverCard({
  issue = "ISSUE 09",
  category = "ARCHITECTURE",
  title = "The Tactile Web",
  author = "Aria Chen",
  readTime = "8 min read",
  className,
}: {
  issue?: string;
  category?: string;
  title?: string;
  author?: string;
  readTime?: string;
  className?: string;
}) {
  return (
    <div className={cn("group flex h-80 w-60 flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-b from-zinc-800 via-zinc-900 to-black p-5 text-white shadow-xl", className)}>
      <div className="flex items-center justify-between font-mono text-[10px] tracking-widest text-zinc-300">
        <span>{issue}</span>
        <span>{category}</span>
      </div>
      <div className="space-y-2 transition-transform duration-300 group-hover:-translate-y-1 motion-reduce:transition-none">
        <h3 className="font-serif-editorial text-4xl leading-none">{title}</h3>
        <div className="flex items-center justify-between border-t border-white/15 pt-2.5 text-[11px] text-zinc-400">
          <span>{author}</span>
          <span>{readTime}</span>
        </div>
      </div>
    </div>
  );
}
