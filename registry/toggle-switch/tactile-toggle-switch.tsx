"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";

export interface TactileToggleSwitchProps {
  variant?: "dark" | "focus-outlined" | "medium" | "large-labeled";
  defaultChecked?: boolean;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function TactileToggleSwitch({
  variant = "focus-outlined",
  defaultChecked = true,
  label = "Automatic Dark Mode Sync",
  accentColor = "#0f766e",
  className,
}: TactileToggleSwitchProps) {
  const [checked, setChecked] = useState(defaultChecked);

  const isLarge = variant === "large-labeled";
  const trackSize = isLarge ? "h-8 w-14" : variant === "medium" ? "h-6 w-11" : "h-7 w-12";
  const thumbSize = isLarge ? "h-6 w-6" : variant === "medium" ? "h-4 w-4" : "h-5 w-5";
  const thumbTranslate = isLarge ? "translate-x-6" : variant === "medium" ? "translate-x-5" : "translate-x-5";

  return (
    <div
      className={cn(
        "inline-flex items-center gap-3 rounded-xl border px-3.5 py-2.5",
        variant === "dark"
          ? "border-zinc-800 bg-zinc-950 text-zinc-100"
          : "border-zinc-200 bg-white text-zinc-900",
        className,
      )}
    >
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => setChecked((c) => !c)}
        style={checked ? { backgroundColor: accentColor } : undefined}
        className={cn(
          "relative inline-flex shrink-0 items-center rounded-full p-1 transition-colors",
          trackSize,
          !checked && (variant === "dark" ? "bg-zinc-700" : "bg-zinc-300"),
          variant === "focus-outlined" &&
            "focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2",
        )}
      >
        <span
          className={cn(
            "inline-block rounded-full bg-white shadow-sm transition-transform",
            thumbSize,
            checked ? thumbTranslate : "translate-x-0",
          )}
        />
      </button>

      <div className="text-xs">
        <span className="font-medium">{label}</span>
        {isLarge && (
          <span className="ml-2 rounded-full bg-zinc-100 px-2 py-0.5 font-mono text-[10px] text-zinc-700">
            {checked ? "ON" : "OFF"}
          </span>
        )}
      </div>
    </div>
  );
}
