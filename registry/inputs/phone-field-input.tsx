"use client";

import React, { useId, useState } from "react";
import { cn } from "@/lib/utils";

export interface PhoneFieldInputProps {
  label?: string;
  dialCode?: string;
  placeholder?: string;
  value?: string;
  onChange?: (rawDigits: string) => void;
  disabled?: boolean;
  errorMessage?: string;
  className?: string;
}

function formatUsPhone(digits: string): string {
  const clean = digits.replace(/\D/g, "").slice(0, 10);
  if (clean.length <= 3) return clean;
  if (clean.length <= 6) return `(${clean.slice(0, 3)}) ${clean.slice(3)}`;
  return `(${clean.slice(0, 3)}) ${clean.slice(3, 6)}-${clean.slice(6)}`;
}

export function PhoneFieldInput({
  label = "Phone number",
  dialCode = "+1",
  placeholder = "(555) 234-5678",
  value: controlled,
  onChange,
  disabled = false,
  errorMessage,
  className,
}: PhoneFieldInputProps) {
  const id = useId();
  const [internal, setInternal] = useState(controlled ?? "");
  const digits = (controlled ?? internal).replace(/\D/g, "").slice(0, 10);

  return (
    <div className={cn("w-full max-w-sm space-y-1.5", className)}>
      <label htmlFor={id} className="block text-xs font-medium text-zinc-700">
        {label}
      </label>
      <div
        className={cn(
          "flex h-10 items-center overflow-hidden rounded-xl border bg-white transition-colors",
          errorMessage
            ? "border-red-400 focus-within:border-red-500"
            : "border-zinc-200 focus-within:border-zinc-900",
          disabled && "bg-zinc-50 opacity-60",
        )}
      >
        <span className="flex h-full items-center border-r border-zinc-200 bg-zinc-50 px-3 font-mono text-xs font-medium text-zinc-600">
          {dialCode}
        </span>
        <input
          id={id}
          type="tel"
          inputMode="numeric"
          value={formatUsPhone(digits)}
          disabled={disabled}
          placeholder={placeholder}
          onChange={(e) => {
            const raw = e.target.value.replace(/\D/g, "").slice(0, 10);
            if (controlled === undefined) setInternal(raw);
            onChange?.(raw);
          }}
          className="h-full w-full bg-transparent px-3 font-mono text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none"
        />
      </div>
      {errorMessage && <p className="text-xs text-red-600">{errorMessage}</p>}
    </div>
  );
}
