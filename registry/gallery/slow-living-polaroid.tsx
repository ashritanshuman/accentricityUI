"use client";

import React from "react";
import { cn } from "@/lib/utils";

export function SlowLivingPolaroid({
  caption = "slow mornings, quiet craft",
  className,
}: {
  caption?: string;
  className?: string;
}) {
  return (
    <div className={cn("flex w-64 flex-col items-center rounded-3xl bg-zinc-950 p-6 text-zinc-200 shadow-lg", className)}>
      <div className="relative w-44 rotate-2 bg-white p-2.5 pb-6 text-zinc-900 shadow">
        <span aria-hidden="true" className="absolute -top-2.5 left-1/2 h-4 w-12 -translate-x-1/2 -rotate-3 bg-amber-100/80" />
        <div className="aspect-square w-full bg-gradient-to-br from-stone-200 to-amber-100" />
      </div>
      <p className="mt-5 font-serif-editorial text-lg lowercase tracking-wide text-zinc-300">
        {caption}
      </p>
    </div>
  );
}
