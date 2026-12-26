"use client";

import React from "react";
import { Bike, Leaf } from "lucide-react";
import { cn } from "@/lib/utils";

export function ElectricScooterWidget({
  distance = "6.4 km",
  avgSpeed = "19 km/h",
  duration = "20 min",
  className,
}: {
  distance?: string;
  avgSpeed?: string;
  duration?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "w-72 rounded-3xl border border-zinc-200 bg-white p-5 shadow-xs",
        className,
      )}
    >
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
          <Leaf className="h-3.5 w-3.5" /> Zero emission
        </span>
        <Bike className="h-5 w-5 text-zinc-700" />
      </div>
      <div className="mt-4">
        <p className="text-xs text-zinc-500">Latest Ride</p>
        <p className="font-mono text-2xl font-semibold text-zinc-950">{distance}</p>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2 border-t border-zinc-100 pt-3 text-xs">
        <div>
          <p className="text-zinc-400">Avg speed</p>
          <p className="font-mono font-medium text-zinc-900">{avgSpeed}</p>
        </div>
        <div>
          <p className="text-zinc-400">Duration</p>
          <p className="font-mono font-medium text-zinc-900">{duration}</p>
        </div>
      </div>
    </div>
  );
}
