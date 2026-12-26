"use client";

import React, { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export function FocusBreathWidget({ className }: { className?: string }) {
  const [running, setRunning] = useState(false);
  const [inhale, setInhale] = useState(true);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setInhale((v) => !v), 4000);
    return () => clearInterval(id);
  }, [running]);

  return (
    <button
      type="button"
      onClick={() => setRunning((r) => !r)}
      aria-pressed={running}
      className={cn(
        "flex h-48 w-48 cursor-pointer flex-col items-center justify-between rounded-3xl border border-teal-200 bg-teal-50/70 p-4 text-teal-950 select-none",
        className,
      )}
    >
      <span className="text-[11px] font-semibold uppercase tracking-wider text-teal-700">
        Focus Breath
      </span>
      <div className="relative flex h-24 w-24 items-center justify-center">
        <span
          className={cn(
            "h-20 w-20 rounded-full bg-teal-400/35 transition-transform duration-[4000ms] ease-in-out motion-reduce:transition-none",
            running ? (inhale ? "scale-110" : "scale-75") : "scale-90",
          )}
        />
        <span className="absolute text-xs font-semibold text-teal-900">
          {running ? (inhale ? "Inhale" : "Exhale") : "Tap to start"}
        </span>
      </div>
      <span className="text-[11px] text-teal-700">{running ? "4s cycle · Tap to pause" : "4s inhale / 4s exhale"}</span>
    </button>
  );
}
