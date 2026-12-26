"use client";

import React from "react";
import { cn } from "@/lib/utils";

export function GalleryWallCard({
  title = "Study in Horizon IV",
  artist = "E. Lindqvist, 2026",
  className,
}: {
  title?: string;
  artist?: string;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col items-center gap-3", className)}>
      <div className="border-8 border-zinc-900 bg-[#f6f3ec] p-5 shadow-md">
        <div className="h-36 w-48 border border-stone-300 bg-gradient-to-b from-sky-200 via-amber-100 to-stone-300" />
      </div>
      <div className="text-center">
        <p className="font-serif-editorial text-lg text-zinc-950">{title}</p>
        <p className="text-xs text-zinc-500">{artist}</p>
      </div>
    </div>
  );
}
