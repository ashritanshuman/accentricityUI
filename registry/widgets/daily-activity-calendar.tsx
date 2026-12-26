"use client";

import React from "react";
import { cn } from "@/lib/utils";

export function DailyActivityCalendarWidget({
  highlightDay = 18,
  activeDays = [14, 15, 16, 17],
  className,
}: {
  highlightDay?: number;
  activeDays?: number[];
  className?: string;
}) {
  const days = Array.from({ length: 30 }, (_, i) => i + 1);

  return (
    <div
      className={cn(
        "w-64 rounded-3xl border border-zinc-200 bg-white p-4 shadow-xs",
        className,
      )}
    >
      <div className="mb-3 flex items-center justify-between text-xs">
        <span className="font-semibold text-zinc-950">Activity Streak</span>
        <span className="font-mono text-emerald-700">{activeDays.length + 1}d streak</span>
      </div>
      <div className="grid grid-cols-7 gap-1.5 text-center font-mono text-[11px]">
        {days.map((day) => {
          const isToday = day === highlightDay;
          const isStreak = activeDays.includes(day);
          return (
            <span
              key={day}
              className={cn(
                "flex h-7 w-7 items-center justify-center rounded-lg",
                isToday
                  ? "bg-orange-500 font-semibold text-white"
                  : isStreak
                    ? "bg-emerald-100 font-medium text-emerald-800"
                    : "text-zinc-500",
              )}
            >
              {day}
            </span>
          );
        })}
      </div>
    </div>
  );
}
