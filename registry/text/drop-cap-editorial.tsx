"use client";

import React from "react";
import { cn } from "@/lib/utils";

export function DropCapEditorial({
  author = "Dieter Rams",
  className,
}: {
  author?: string;
  className?: string;
}) {
  return (
    <blockquote className={cn("w-full max-w-md rounded-2xl border border-stone-200 bg-[#fcfaf6] p-6", className)}>
      <p className="text-sm leading-relaxed text-stone-800">
        <span className="float-left mr-3 font-serif-editorial text-5xl leading-[0.85] text-stone-950">
          G
        </span>
        ood design is as little design as possible. Less, but better—because it concentrates on the
        essential aspects, and the products are not burdened with non-essentials.
      </p>
      <footer className="mt-4 font-mono text-xs text-stone-500">— {author}</footer>
    </blockquote>
  );
}
