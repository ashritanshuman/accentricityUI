"use client";

import React, { useId, useState } from "react";
import { cn } from "@/lib/utils";

export interface FloatingLabelFieldInputProps {
  label?: string;
  type?: string;
  value?: string;
  onChange?: (value: string) => void;
  errorMessage?: string;
  disabled?: boolean;
  className?: string;
}

export function FloatingLabelFieldInput({
  label = "Full name",
  type = "text",
  value: controlled,
  onChange,
  errorMessage,
  disabled = false,
  className,
}: FloatingLabelFieldInputProps) {
  const id = useId();
  const [internal, setInternal] = useState(controlled ?? "");
  const val = controlled ?? internal;

  return (
    <div className={cn("w-full max-w-sm space-y-1", className)}>
      <div className="relative">
        <input
          id={id}
          type={type}
          value={val}
          disabled={disabled}
          placeholder=" "
          onChange={(e) => {
            if (controlled === undefined) setInternal(e.target.value);
            onChange?.(e.target.value);
          }}
          className={cn(
            "peer h-11 w-full rounded-xl border bg-white px-3.5 pt-2 text-sm text-zinc-900 focus:outline-none",
            errorMessage
              ? "border-red-400 focus:border-red-500"
              : "border-zinc-200 focus:border-zinc-900",
            disabled && "cursor-not-allowed bg-zinc-50 opacity-60",
          )}
        />
        <label
          htmlFor={id}
          className={cn(
            "pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 bg-white px-1 text-sm text-zinc-500 transition-all duration-150 motion-reduce:transition-none",
            "peer-focus:top-0 peer-focus:text-[11px] peer-focus:font-medium peer-focus:text-zinc-900",
            "peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-[11px] peer-[:not(:placeholder-shown)]:font-medium",
          )}
        >
          {label}
        </label>
      </div>
      {errorMessage && <p className="text-xs text-red-600">{errorMessage}</p>}
    </div>
  );
}
