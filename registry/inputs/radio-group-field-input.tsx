"use client";

import React, { useId, useState } from "react";
import { cn } from "@/lib/utils";

export interface RadioCardOption {
  value: string;
  label: string;
  description: string;
}

export interface RadioGroupFieldInputProps {
  label?: string;
  options?: RadioCardOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
  className?: string;
}

const DEFAULT_OPTIONS: RadioCardOption[] = [
  { value: "standard", label: "Standard Shipping", description: "Free · Arrives in 3–5 business days" },
  { value: "express", label: "Express Courier", description: "$12 · Next-day tracked delivery" },
];

export function RadioGroupFieldInput({
  label = "Delivery method",
  options = DEFAULT_OPTIONS,
  value: controlled,
  defaultValue = options[0]?.value,
  onChange,
  disabled = false,
  className,
}: RadioGroupFieldInputProps) {
  const groupName = useId();
  const [internal, setInternal] = useState(defaultValue);
  const selected = controlled ?? internal;

  const choose = (val: string) => {
    if (disabled) return;
    if (controlled === undefined) setInternal(val);
    onChange?.(val);
  };

  return (
    <fieldset disabled={disabled} className={cn("w-full max-w-sm space-y-2", className)}>
      <legend className="text-xs font-medium text-zinc-700">{label}</legend>
      <div className="space-y-2">
        {options.map((opt) => {
          const active = selected === opt.value;
          return (
            <label
              key={opt.value}
              className={cn(
                "flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition-colors",
                active
                  ? "border-zinc-900 bg-zinc-50/70"
                  : "border-zinc-200 bg-white hover:border-zinc-300",
                disabled && "cursor-not-allowed opacity-50",
              )}
            >
              <input
                type="radio"
                name={groupName}
                value={opt.value}
                checked={active}
                onChange={() => choose(opt.value)}
                className="mt-1 h-4 w-4 accent-zinc-900"
              />
              <div>
                <div className="text-sm font-medium text-zinc-900">{opt.label}</div>
                <div className="text-xs text-zinc-500">{opt.description}</div>
              </div>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
