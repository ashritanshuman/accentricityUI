"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";

export function DateRangePicker({ className }: { className?: string }) {
  const [start, setStart] = useState<number | null>(10);
  const [end, setEnd] = useState<number | null>(15);

  const pick = (day: number) => {
    if (start === null || (start !== null && end !== null)) {
      setStart(day);
      setEnd(null);
    } else if (day < start) {
      setEnd(start);
      setStart(day);
    } else {
      setEnd(day);
    }
  };

  return (
    <div className={cn("w-72 rounded-2xl border border-zinc-200 bg-white p-4 shadow-xs", className)}>
      <div className="mb-3 flex items-center justify-between text-xs">
        <span className="font-semibold text-zinc-950">December 2026</span>
        <span className="font-mono text-zinc-500">
          {start && end ? `Dec ${start} – Dec ${end}` : start ? `Check-in: ${start}` : "Pick dates"}
        </span>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center font-mono text-xs">
        {Array.from({ length: 28 }, (_, i) => i + 1).map((day) => {
          const isEdge = day === start || day === end;
          const inRange = start !== null && end !== null && day > start && day < end;
          return (
            <button
              key={day}
              type="button"
              onClick={() => pick(day)}
              className={cn(
                "h-8 w-8 cursor-pointer rounded-lg transition-colors",
                isEdge
                  ? "bg-zinc-900 font-semibold text-white"
                  : inRange
                    ? "bg-zinc-100 text-zinc-900"
                    : "text-zinc-600 hover:bg-zinc-50",
              )}
            >
              {day}
            </button>
          );
        })}
      </div>
    </div>
  );
}
