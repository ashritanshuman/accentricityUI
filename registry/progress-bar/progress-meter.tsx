"use client";

import React, { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ProgressMeterProps {
  variant?: "labeled-linear" | "rounded" | "scroll-indicator" | "circular";
  accentColor?: string;
  initialValue?: number;
  className?: string;
}

export function ProgressMeter({
  variant = "labeled-linear",
  accentColor = "#0f766e",
  initialValue = 68,
  className,
}: ProgressMeterProps) {
  const [value, setValue] = useState(initialValue);
  const clamped = Math.max(0, Math.min(100, value));
  const circumference = 2 * Math.PI * 36;
  const strokeOffset = circumference * (1 - clamped / 100);

  return (
    <div className={cn("w-full max-w-sm space-y-4", className)}>
      {variant === "circular" ? (
        <div className="flex items-center gap-4">
          <div className="relative flex h-24 w-24 items-center justify-center">
            <svg className="h-24 w-24 -rotate-90" viewBox="0 0 88 88" role="progressbar" aria-valuenow={clamped} aria-valuemin={0} aria-valuemax={100}>
              <circle cx="44" cy="44" r="36" fill="none" stroke="#e4e4e7" strokeWidth="8" />
              <circle
                cx="44"
                cy="44"
                r="36"
                fill="none"
                stroke={accentColor}
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={strokeOffset}
                className="transition-all duration-300"
              />
            </svg>
            <span className="absolute font-mono text-sm font-semibold text-zinc-950">{clamped}%</span>
          </div>
          <div className="space-y-1">
            <p className="text-sm font-semibold text-zinc-950">Bundle Optimization</p>
            <p className="text-xs text-zinc-500">Tree-shaken across client chunks</p>
          </div>
        </div>
      ) : (
        <div className="space-y-1.5">
          {variant !== "scroll-indicator" && (
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-zinc-700">Deployment pipeline</span>
              <span className="font-mono font-semibold text-zinc-950">{clamped}%</span>
            </div>
          )}
          <div
            role="progressbar"
            aria-valuenow={clamped}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Progress indicator"
            className={cn(
              "w-full overflow-hidden bg-zinc-200",
              variant === "scroll-indicator" ? "h-1.5 rounded-none" : variant === "rounded" ? "h-3 rounded-full" : "h-2.5 rounded-md",
            )}
          >
            <div
              style={{ width: `${clamped}%`, backgroundColor: accentColor }}
              className="h-full transition-all duration-300"
            />
          </div>
        </div>
      )}

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setValue((v) => Math.max(0, v - 10))}
          aria-label="Decrease progress"
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-100"
        >
          <Minus className="h-3.5 w-3.5" />
        </button>
        <input
          type="range"
          min={0}
          max={100}
          value={clamped}
          onChange={(e) => setValue(Number(e.target.value))}
          aria-label="Adjust progress percentage"
          className="flex-1 accent-zinc-900"
        />
        <button
          type="button"
          onClick={() => setValue((v) => Math.min(100, v + 10))}
          aria-label="Increase progress"
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-100"
        >
          <Plus className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
