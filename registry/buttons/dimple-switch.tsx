"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";

export interface DimpleSwitchProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  label?: string;
  disabled?: boolean;
  accentColor?: string;
  className?: string;
}

export function DimpleSwitch({
  checked: controlledChecked,
  defaultChecked = false,
  onCheckedChange,
  label = "Power toggle",
  disabled = false,
  accentColor,
  className,
}: DimpleSwitchProps) {
  const [internalChecked, setInternalChecked] = useState(defaultChecked);
  const isControlled = controlledChecked !== undefined;
  const isOn = isControlled ? controlledChecked : internalChecked;

  const toggle = () => {
    if (disabled) return;
    const next = !isOn;
    if (!isControlled) setInternalChecked(next);
    onCheckedChange?.(next);
  };

  return (
    <label
      className={cn(
        "inline-flex cursor-pointer items-center gap-3 select-none",
        disabled && "cursor-not-allowed opacity-50",
        className,
      )}
    >
      <input
        type="checkbox"
        role="switch"
        aria-label={label}
        checked={isOn}
        disabled={disabled}
        onChange={toggle}
        className="sr-only peer"
      />
      <span
        style={isOn && accentColor ? { backgroundColor: accentColor } : undefined}
        className={cn(
          "relative inline-flex h-8 w-14 items-center rounded-full border p-1 transition-colors duration-200 motion-reduce:transition-none",
          "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-zinc-900",
          isOn
            ? "border-amber-600/40 bg-amber-500 shadow-[inset_0_2px_4px_rgba(0,0,0,0.2)]"
            : "border-zinc-300 bg-zinc-200 shadow-[inset_0_2px_4px_rgba(0,0,0,0.14)]",
        )}
      >
        <span
          className={cn(
            "flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-b from-white to-zinc-100 shadow-[0_2px_5px_rgba(0,0,0,0.25)] transition-transform duration-200 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none",
            isOn ? "translate-x-6" : "translate-x-0",
          )}
        >
          <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-b from-zinc-200 to-zinc-50 shadow-inner" />
        </span>
      </span>
      {label && <span className="text-sm font-medium text-zinc-800">{label}</span>}
    </label>
  );
}
