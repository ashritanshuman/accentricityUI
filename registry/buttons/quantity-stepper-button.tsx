"use client";

import React, { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export interface QuantityStepperButtonProps {
  value?: number;
  initialValue?: number;
  min?: number;
  max?: number;
  onChange?: (value: number) => void;
  disabled?: boolean;
  className?: string;
}

export function QuantityStepperButton({
  value: controlledValue,
  initialValue = 1,
  min = 0,
  max = 10,
  onChange,
  disabled = false,
  className,
}: QuantityStepperButtonProps) {
  const [internal, setInternal] = useState(initialValue);
  const isControlled = controlledValue !== undefined;
  const count = isControlled ? controlledValue : internal;

  const update = (next: number) => {
    const clamped = Math.min(max, Math.max(min, next));
    if (!isControlled) setInternal(clamped);
    onChange?.(clamped);
  };

  return (
    <div
      role="group"
      aria-label="Quantity stepper"
      className={cn(
        "inline-flex h-10 items-center rounded-xl border border-zinc-200 bg-white p-1 shadow-xs",
        disabled && "opacity-50",
        className,
      )}
    >
      <button
        type="button"
        aria-label="Decrease quantity"
        disabled={disabled || count <= min}
        onClick={() => update(count - 1)}
        className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-zinc-700 transition-colors hover:bg-zinc-100 disabled:cursor-not-allowed disabled:opacity-40"
      >
        <Minus className="h-3.5 w-3.5" />
      </button>
      <span
        aria-live="polite"
        className="min-w-10 text-center font-mono text-sm font-semibold tabular-nums text-zinc-900"
      >
        {count}
      </span>
      <button
        type="button"
        aria-label="Increase quantity"
        disabled={disabled || count >= max}
        onClick={() => update(count + 1)}
        className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-zinc-700 transition-colors hover:bg-zinc-100 disabled:cursor-not-allowed disabled:opacity-40"
      >
        <Plus className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
