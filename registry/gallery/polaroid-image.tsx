"use client";

import React from "react";
import { cn } from "@/lib/utils";

export function PolaroidImageCard({
  caption = "Morning coffee & grid paper",
  date = "12 · 20 · 26",
  className,
}: {
  caption?: string;
  date?: string;
  className?: string;
}) {
  return (
    <figure className={cn("w-56 -rotate-2 rounded-sm border border-zinc-200 bg-white p-3 pb-5 shadow-md transition-transform duration-300 hover:rotate-0 motion-reduce:transition-none", className)}>
      <div className="aspect-square w-full bg-gradient-to-br from-amber-100 via-orange-100 to-stone-200" />
      <figcaption className="mt-3 flex items-center justify-between text-xs text-zinc-700">
        <span className="font-medium">{caption}</span>
        <span className="font-mono text-[10px] text-zinc-400">{date}</span>
      </figcaption>
    </figure>
  );
}
