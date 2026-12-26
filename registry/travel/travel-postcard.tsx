"use client";

import React from "react";
import { Compass } from "lucide-react";
import { cn } from "@/lib/utils";

export function TravelPostcard({
  title = "Greetings from Lisbon",
  location = "38.7223° N, 9.1393° W",
  signature = "— Elena",
  className,
}: {
  title?: string;
  location?: string;
  signature?: string;
  className?: string;
}) {
  return (
    <div className={cn("w-full max-w-sm rounded-2xl border border-amber-200 bg-[#fbf5e9] p-6 text-stone-900 shadow-xs", className)}>
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1 rounded-full bg-amber-200/60 px-2.5 py-0.5 font-mono text-[10px] font-semibold">
          <Compass className="h-3 w-3" /> {location}
        </span>
      </div>
      <h3 className="mt-4 font-serif-editorial text-2xl">{title}</h3>
      <p className="mt-2 text-xs leading-relaxed text-stone-700">
        Terracotta roofs, morning tram bells, and warm pastel light across the river.
      </p>
      <p className="mt-4 text-right font-serif-editorial italic text-stone-800">{signature}</p>
    </div>
  );
}
