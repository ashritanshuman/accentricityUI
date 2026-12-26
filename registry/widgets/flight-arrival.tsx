"use client";

import React from "react";
import { Plane } from "lucide-react";
import { cn } from "@/lib/utils";

export function FlightArrivalWidget({
  from = "SFO",
  to = "HND",
  eta = "Arriving in 1h 42m",
  progress = 72,
  className,
}: {
  from?: string;
  to?: string;
  eta?: string;
  progress?: number;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "w-72 rounded-3xl border border-zinc-200 bg-white p-5 shadow-xs",
        className,
      )}
    >
      <div className="flex items-center justify-between text-xs font-medium text-zinc-500">
        <span>Flight NH 007</span>
        <span className="text-emerald-700 font-semibold">On Time</span>
      </div>
      <div className="mt-3 flex items-center justify-between font-mono text-2xl font-semibold text-zinc-950">
        <span>{from}</span>
        <span>{to}</span>
      </div>
      <div className="relative mt-4 h-1.5 w-full rounded-full bg-zinc-100">
        <div
          style={{ width: `${progress}%` }}
          className="h-full rounded-full bg-zinc-900"
        />
        <Plane
          style={{ left: `calc(${progress}% - 8px)` }}
          className="absolute -top-2 h-5 w-5 text-zinc-950"
        />
      </div>
      <p className="mt-4 text-xs font-medium text-zinc-600">{eta}</p>
    </div>
  );
}
