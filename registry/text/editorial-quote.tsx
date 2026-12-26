"use client";

import React from "react";
import { cn } from "@/lib/utils";

export function EditorialQuote({
  issue = "ISSUE 14 · DESIGN SYSTEMS",
  author = "Nora Patel",
  role = "Staff Product Designer",
  className,
}: {
  issue?: string;
  author?: string;
  role?: string;
  className?: string;
}) {
  return (
    <figure className={cn("w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-6 shadow-xs", className)}>
      <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-400">{issue}</p>
      <blockquote className="mt-3 font-serif-editorial text-2xl leading-snug text-zinc-950">
        &ldquo;Clarity comes from <mark className="rounded bg-amber-100 px-1 text-zinc-950">restraint</mark>,
        never from ornament.&rdquo;
      </blockquote>
      <figcaption className="mt-4 text-xs">
        <span className="font-semibold text-zinc-900">{author}</span>{" "}
        <span className="text-zinc-500">· {role}</span>
      </figcaption>
    </figure>
  );
}
