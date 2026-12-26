"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";

export interface SegmentedOption {
  label: string;
  value: string;
}

export interface SegmentedToggleButtonProps {
  options?: SegmentedOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  radius?: "none" | "sm" | "md" | "lg" | "full";
  className?: string;
}

const DEFAULT_OPTIONS: SegmentedOption[] = [
  { label: "Day", value: "day" },
  { label: "Week", value: "week" },
  { label: "Month", value: "month" },
];

const RADIUS_MAP = {
  none: "rounded-none",
  sm: "rounded-md",
  md: "rounded-xl",
  lg: "rounded-2xl",
  full: "rounded-full",
};

export function SegmentedToggleButton({
  options = DEFAULT_OPTIONS,
  value: controlledValue,
  defaultValue = options[0]?.value,
  onChange,
  radius = "md",
  className,
}: SegmentedToggleButtonProps) {
  const [internal, setInternal] = useState(defaultValue);
  const active = controlledValue ?? internal;

  const select = (val: string) => {
    if (controlledValue === undefined) setInternal(val);
    onChange?.(val);
  };

  return (
    <div
      role="tablist"
      aria-label="View mode"
      className={cn(
        "inline-flex items-center gap-1 border border-zinc-200 bg-zinc-100 p-1",
        RADIUS_MAP[radius],
        className,
      )}
    >
      {options.map((opt) => {
        const selected = active === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => select(opt.value)}
            className={cn(
              "cursor-pointer px-3.5 py-1.5 text-xs font-medium transition-all duration-150 select-none motion-reduce:transition-none",
              RADIUS_MAP[radius],
              selected
                ? "bg-white text-zinc-950 shadow-xs"
                : "text-zinc-600 hover:text-zinc-900",
            )}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
