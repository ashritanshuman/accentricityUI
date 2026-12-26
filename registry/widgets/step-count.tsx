"use client";

import React from "react";
import { cn } from "@/lib/utils";

export function StepCountWidget({
  steps = 8420,
  goal = 10000,
  className,
}: {
  steps?: number;
  goal?: number;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex w-64 flex-col justify-between rounded-3xl border border-zinc-200 bg-white p-5 shadow-xs",
        className,
      )}
    >
      <p className="text-xs font-medium uppercase tracking-wider text-zinc-400">Steps Today</p>
      <p className="mt-2 font-mono text-4xl font-semibold tracking-tight text-zinc-950">
        {steps.toLocaleString()}
      </p>
      <div className="mt-4 flex items-center justify-between border-t border-zinc-100 pt-3 text-xs text-zinc-500">
        <span>Daily goal</span>
        <span className="font-mono font-medium text-zinc-800">{goal.toLocaleString()}</span>
      </div>
    </div>
  );
}
