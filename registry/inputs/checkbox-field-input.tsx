"use client";

import React, { useId, useState } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export interface CheckboxFieldInputProps {
  label?: string;
  hint?: string;
  errorMessage?: string;
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
  className?: string;
}

export function CheckboxFieldInput({
  label = "Accept terms and privacy policy",
  hint = "You can update notification preferences anytime.",
  errorMessage,
  checked: controlled,
  defaultChecked = false,
  onCheckedChange,
  disabled = false,
  className,
}: CheckboxFieldInputProps) {
  const id = useId();
  const [internal, setInternal] = useState(defaultChecked);
  const isChecked = controlled ?? internal;

  const toggle = () => {
    if (disabled) return;
    const next = !isChecked;
    if (controlled === undefined) setInternal(next);
    onCheckedChange?.(next);
  };

  return (
    <div className={cn("w-full max-w-sm space-y-1.5", className)}>
      <label
        htmlFor={id}
        className={cn(
          "flex cursor-pointer items-start gap-3 select-none",
          disabled && "cursor-not-allowed opacity-50",
        )}
      >
        <input
          id={id}
          type="checkbox"
          checked={isChecked}
          disabled={disabled}
          onChange={toggle}
          aria-invalid={Boolean(errorMessage) || undefined}
          className="peer sr-only"
        />
        <span
          className={cn(
            "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors",
            "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-zinc-900",
            isChecked
              ? "border-zinc-900 bg-zinc-900 text-white"
              : errorMessage
                ? "border-red-400 bg-white"
                : "border-zinc-300 bg-white",
          )}
        >
          {isChecked && <Check className="h-3.5 w-3.5 stroke-[2.5]" />}
        </span>
        <span className="space-y-0.5">
          <span className="block text-sm font-medium text-zinc-900">{label}</span>
          {hint && <span className="block text-xs text-zinc-500">{hint}</span>}
        </span>
      </label>
      {errorMessage && (
        <p role="alert" className="pl-8 text-xs text-red-600">
          {errorMessage}
        </p>
      )}
    </div>
  );
}
