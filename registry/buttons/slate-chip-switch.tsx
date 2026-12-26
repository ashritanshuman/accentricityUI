"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";

export interface SlateChipSwitchProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  label?: string;
  disabled?: boolean;
  accentColor?: string;
  className?: string;
}

export function SlateChipSwitch({
  checked: controlled,
  defaultChecked = false,
  onCheckedChange,
  label = "Notifications",
  disabled = false,
  accentColor,
  className,
}: SlateChipSwitchProps) {
  const [internal, setInternal] = useState(defaultChecked);
  const isOn = controlled ?? internal;

  const toggle = () => {
    if (disabled) return;
    const next = !isOn;
    if (controlled === undefined) setInternal(next);
    onCheckedChange?.(next);
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isOn}
      disabled={disabled}
      onClick={toggle}
      className={cn(
        "inline-flex cursor-pointer items-center gap-3 rounded-full border border-zinc-200 bg-white py-1.5 pl-2 pr-3.5 text-xs font-medium text-zinc-800 transition-colors hover:bg-zinc-50 select-none",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900",
        "disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
    >
      <span
        style={isOn && accentColor ? { backgroundColor: accentColor } : undefined}
        className={cn(
          "relative inline-flex h-5 w-9 items-center rounded-full p-0.5 transition-colors duration-200 motion-reduce:transition-none",
          isOn ? "bg-sky-500" : "bg-slate-300",
        )}
      >
        <span
          className={cn(
            "h-4 w-4 rounded-full bg-white shadow-xs transition-transform duration-200 motion-reduce:transition-none",
            isOn ? "translate-x-4" : "translate-x-0",
          )}
        />
      </span>
      <span>{label}</span>
    </button>
  );
}
