"use client";

import React, { useState } from "react";
import { Lock, Unlock } from "lucide-react";
import { cn } from "@/lib/utils";

export interface CinderLatchButtonProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (latched: boolean) => void;
  disabled?: boolean;
  accentColor?: string;
  className?: string;
}

export function CinderLatchButton({
  label = "Arm latch",
  defaultChecked = false,
  onChange,
  disabled = false,
  accentColor,
  className,
}: CinderLatchButtonProps) {
  const [latched, setLatched] = useState(defaultChecked);

  const toggle = () => {
    if (disabled) return;
    const next = !latched;
    setLatched(next);
    onChange?.(next);
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={latched}
      disabled={disabled}
      onClick={toggle}
      className={cn(
        "group relative inline-flex h-12 cursor-pointer items-center gap-3 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900 px-5 text-sm font-semibold text-zinc-100 transition-all duration-200 select-none motion-reduce:transition-none",
        "shadow-[0_6px_18px_rgba(0,0,0,0.28),inset_0_1px_0_rgba(255,255,255,0.12)]",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900",
        "disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
    >
      <span
        aria-hidden="true"
        style={latched && accentColor ? { backgroundColor: accentColor } : undefined}
        className={cn(
          "absolute inset-x-4 bottom-0 h-0.5 rounded-full transition-opacity duration-200",
          latched ? "bg-amber-500 opacity-100 shadow-[0_0_10px_rgba(245,158,11,0.8)]" : "bg-zinc-600 opacity-40",
        )}
      />
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-zinc-800 shadow-inner">
        {latched ? (
          <Lock className="h-3.5 w-3.5 text-amber-400" />
        ) : (
          <Unlock className="h-3.5 w-3.5 text-zinc-400" />
        )}
      </span>
      <span>{label}</span>
      <span
        className={cn(
          "ml-1 rounded px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider",
          latched ? "bg-amber-500/20 text-amber-300" : "bg-zinc-800 text-zinc-400",
        )}
      >
        {latched ? "Armed" : "Safe"}
      </span>
    </button>
  );
}
