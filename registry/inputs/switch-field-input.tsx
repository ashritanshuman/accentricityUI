"use client";

import React, { useId, useState } from "react";
import { cn } from "@/lib/utils";

export interface SwitchFieldInputProps {
  label?: string;
  hint?: string;
  errorMessage?: string;
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
  className?: string;
}

export function SwitchFieldInput({
  label = "Automatic deployments",
  hint = "Rebuild preview branches whenever commits are pushed.",
  errorMessage,
  checked: controlled,
  defaultChecked = true,
  onCheckedChange,
  disabled = false,
  className,
}: SwitchFieldInputProps) {
  const id = useId();
  const [internal, setInternal] = useState(defaultChecked);
  const isOn = controlled ?? internal;

  const toggle = () => {
    if (disabled) return;
    const next = !isOn;
    if (controlled === undefined) setInternal(next);
    onCheckedChange?.(next);
  };

  return (
    <div className={cn("w-full max-w-sm space-y-1.5", className)}>
      <div className="flex items-start justify-between gap-4 rounded-xl border border-zinc-200 bg-white p-3.5">
        <div className="space-y-0.5">
          <label htmlFor={id} className="block cursor-pointer text-sm font-medium text-zinc-900">
            {label}
          </label>
          {hint && <p className="text-xs text-zinc-500">{hint}</p>}
        </div>
        <button
          id={id}
          type="button"
          role="switch"
          aria-checked={isOn}
          disabled={disabled}
          onClick={toggle}
          className={cn(
            "relative mt-0.5 inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full p-0.5 transition-colors duration-200 motion-reduce:transition-none",
            "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900",
            "disabled:cursor-not-allowed disabled:opacity-50",
            isOn ? "bg-zinc-900" : "bg-zinc-200",
          )}
        >
          <span
            className={cn(
              "h-5 w-5 rounded-full bg-white shadow-xs transition-transform duration-200 motion-reduce:transition-none",
              isOn ? "translate-x-5" : "translate-x-0",
            )}
          />
        </button>
      </div>
      {errorMessage && <p className="text-xs text-red-600">{errorMessage}</p>}
    </div>
  );
}
