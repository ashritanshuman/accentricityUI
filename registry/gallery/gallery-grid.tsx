"use client";

import React from "react";
import { cn } from "@/lib/utils";

export function GalleryGridCard({
  title = "Kyoto Autumn",
  subtitle = "18 photographs",
  overflowCount = 15,
  className,
}: {
  title?: string;
  subtitle?: string;
  overflowCount?: number;
  className?: string;
}) {
  return (
    <div className={cn("w-full max-w-xs rounded-2xl border border-zinc-200 bg-white p-3.5 shadow-xs", className)}>
      <div className="grid grid-cols-3 gap-1.5 overflow-hidden rounded-xl">
        <div className="col-span-2 aspect-square bg-gradient-to-br from-amber-200 via-orange-200 to-rose-200" />
        <div className="grid grid-rows-2 gap-1.5">
          <div className="bg-gradient-to-br from-teal-200 to-emerald-200" />
          <div className="relative bg-gradient-to-br from-zinc-700 to-zinc-900 flex items-center justify-center">
            <span className="font-mono text-xs font-semibold text-white">+{overflowCount}</span>
          </div>
        </div>
      </div>
      <div className="mt-3">
        <h3 className="text-sm font-semibold text-zinc-950">{title}</h3>
        <p className="text-xs text-zinc-500">{subtitle}</p>
      </div>
    </div>
  );
}
