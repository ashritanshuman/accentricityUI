"use client";

import React from "react";
import { HeartPulse } from "lucide-react";
import { cn } from "@/lib/utils";

export function HeartRateWidget({
  bpm = 68,
  zone = "Resting",
  className,
}: {
  bpm?: number;
  zone?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex h-44 w-44 flex-col justify-between rounded-3xl border border-rose-200 bg-rose-50/70 p-4 text-rose-950",
        className,
      )}
    >
      <div className="flex items-center justify-between">
        <HeartPulse className="h-5 w-5 text-rose-600" />
        <span className="rounded-full bg-rose-100 px-2 py-0.5 text-[10px] font-semibold text-rose-700">
          {zone}
        </span>
      </div>
      <div>
        <p className="font-mono text-3xl font-semibold tabular-nums text-rose-950">
          {bpm} <span className="text-sm font-normal text-rose-600">BPM</span>
        </p>
      </div>
      <div className="flex items-end gap-1">
        {[40, 62, 48, 84, 58, 74, 52, 68].map((v, i) => (
          <span
            key={i}
            style={{ height: `${Math.round(v / 3)}px` }}
            className="flex-1 rounded-full bg-rose-400/70"
          />
        ))}
      </div>
    </div>
  );
}
