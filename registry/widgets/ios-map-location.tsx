"use client";

import React from "react";
import { MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

export function IosMapLocationWidget({
  city = "San Francisco",
  coords = "37.7749° N, 122.4194° W",
  className,
}: {
  city?: string;
  coords?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative flex h-40 w-44 flex-col justify-between overflow-hidden rounded-3xl border border-zinc-200 bg-[#f1f5f9] p-4 shadow-xs",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#cbd5e1_1px,transparent_1px),linear-gradient(to_bottom,#cbd5e1_1px,transparent_1px)] bg-[size:22px_22px] opacity-50"
      />
      <div className="relative z-10 flex h-8 w-8 items-center justify-center rounded-full bg-rose-500 text-white shadow">
        <MapPin className="h-4 w-4" />
      </div>
      <div className="relative z-10 rounded-xl bg-white/90 p-2 backdrop-blur-xs">
        <p className="text-xs font-semibold text-zinc-950">{city}</p>
        <p className="truncate font-mono text-[10px] text-zinc-500">{coords}</p>
      </div>
    </div>
  );
}
