"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function WeekStripCalendar({ className }: { className?: string }) {
  const [weekOffset, setWeekOffset] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState(3);
  const baseDay = 14 + weekOffset * 7;

  return (
    <div className={cn("w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-4 shadow-xs", className)}>
      <div className="mb-3 flex items-center justify-between text-xs font-semibold text-zinc-950">
        <span>December 2026</span>
        <div className="flex gap-1">
          <button type="button" aria-label="Previous week" onClick={() => setWeekOffset((w) => w - 1)} className="rounded-lg border border-zinc-200 p-1 hover:bg-zinc-50">
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
          <button type="button" aria-label="Next week" onClick={() => setWeekOffset((w) => w + 1)} className="rounded-lg border border-zinc-200 p-1 hover:bg-zinc-50">
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
      <div className="grid grid-cols-7 gap-1.5">
        {NAMES.map((name, i) => {
          const dayNum = ((baseDay + i - 1 + 31) % 31) + 1;
          const active = i === selectedIdx;
          return (
            <button
              key={name}
              type="button"
              onClick={() => setSelectedIdx(i)}
              className={cn(
                "cursor-pointer rounded-xl py-2 text-center text-xs transition-colors",
                active ? "bg-zinc-950 text-white" : "hover:bg-zinc-100 text-zinc-700",
              )}
            >
              <div className="text-[10px] opacity-70">{name}</div>
              <div className="mt-0.5 font-mono font-semibold">{dayNum}</div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
