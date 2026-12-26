"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";

export interface BatteryFaceWidgetProps {
  level?: number;
  isLow?: boolean;
  className?: string;
}

export function BatteryFaceWidget({
  level: initialLevel = 78,
  isLow,
  className,
}: BatteryFaceWidgetProps) {
  const [pct, setPct] = useState(initialLevel);
  const low = isLow ?? pct <= 20;
  const radius = 34;
  const circ = 2 * Math.PI * radius;
  const offset = circ - (pct / 100) * circ;

  return (
    <button
      type="button"
      onClick={() => setPct((p) => (p <= 20 ? 88 : 16))}
      aria-label={`Battery ${pct} percent, click to toggle low power demo`}
      className={cn(
        "flex h-44 w-44 cursor-pointer flex-col items-center justify-between rounded-3xl border p-4 text-left transition-colors select-none",
        low
          ? "border-amber-200 bg-amber-50/70 text-amber-950"
          : "border-emerald-200 bg-emerald-50/60 text-emerald-950",
        className,
      )}
    >
      <div className="flex w-full items-center justify-between text-xs font-semibold">
        <span>Battery</span>
        <span className="font-mono">{pct}%</span>
      </div>

      <div className="relative flex h-24 w-24 items-center justify-center">
        <svg viewBox="0 0 88 88" className="h-full w-full -rotate-90">
          <circle cx="44" cy="44" r={radius} fill="none" stroke="rgba(0,0,0,0.08)" strokeWidth="7" />
          <circle
            cx="44"
            cy="44"
            r={radius}
            fill="none"
            stroke={low ? "#d97706" : "#059669"}
            strokeWidth="7"
            strokeDasharray={circ}
            strokeDashoffset={offset}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute flex flex-col items-center">
          <div className="flex gap-2.5">
            <span className="h-2 w-2 rounded-full bg-zinc-900" />
            <span className="h-2 w-2 rounded-full bg-zinc-900" />
          </div>
          <svg viewBox="0 0 24 12" className="mt-1 h-2.5 w-5">
            <path
              d={low ? "M4 9 Q12 3 20 9" : "M4 4 Q12 10 20 4"}
              fill="none"
              stroke="#18181b"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>

      <span className="text-[11px] opacity-75">
        {low ? "~1h 15m left · Tap to charge" : "~9h 40m left"}
      </span>
    </button>
  );
}
