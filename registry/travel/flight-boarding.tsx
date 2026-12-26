"use client";

import React from "react";
import { Plane } from "lucide-react";
import { cn } from "@/lib/utils";

export function FlightBoardingPass({
  from = "SFO",
  to = "NRT",
  gate = "G14",
  seat = "12A",
  passenger = "KAI TANAKA",
  className,
}: {
  from?: string;
  to?: string;
  gate?: string;
  seat?: string;
  passenger?: string;
  className?: string;
}) {
  return (
    <div className={cn("w-full max-w-sm overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm", className)}>
      <div className="flex items-center justify-between bg-zinc-950 px-5 py-3 text-white">
        <span className="font-mono text-xs font-semibold tracking-wider">BOARDING PASS</span>
        <Plane className="h-4 w-4 text-teal-400" />
      </div>
      <div className="p-5">
        <div className="flex items-center justify-between font-mono text-3xl font-bold text-zinc-950">
          <span>{from}</span>
          <span className="text-sm font-normal text-zinc-400">→</span>
          <span>{to}</span>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2 border-t border-dashed border-zinc-200 pt-4 font-mono text-xs">
          <div><p className="text-[10px] text-zinc-400">GATE</p><p className="font-semibold">{gate}</p></div>
          <div><p className="text-[10px] text-zinc-400">SEAT</p><p className="font-semibold">{seat}</p></div>
          <div><p className="text-[10px] text-zinc-400">PAX</p><p className="truncate font-semibold">{passenger}</p></div>
        </div>
      </div>
    </div>
  );
}
