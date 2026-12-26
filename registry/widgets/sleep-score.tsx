"use client";

import React from "react";
import { cn } from "@/lib/utils";

export function SleepScoreWidget({
  score = 89,
  quality = "Restorative",
  duration = "7h 42m",
  className,
}: {
  score?: number;
  quality?: string;
  duration?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex h-44 w-44 flex-col justify-between rounded-3xl border border-violet-200 bg-violet-50/70 p-4 text-violet-950",
        className,
      )}
    >
      <div className="flex items-center justify-between text-xs">
        <span className="font-semibold">Sleep</span>
        <span className="font-mono text-[11px] text-violet-700">{duration}</span>
      </div>
      <div>
        <p className="font-mono text-3xl font-semibold tabular-nums">{score}</p>
        <p className="text-xs text-violet-700">{quality}</p>
      </div>
      <div className="flex items-center justify-center gap-3 pt-1">
        <span className="h-0.5 w-3 rounded-full bg-violet-900" />
        <span className="h-0.5 w-3 rounded-full bg-violet-900" />
      </div>
    </div>
  );
}
