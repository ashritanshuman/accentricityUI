"use client";

import React, { useId, useState } from "react";
import { cn } from "@/lib/utils";

export interface TextareaFieldInputProps {
  label?: string;
  placeholder?: string;
  hint?: string;
  errorMessage?: string;
  maxLength?: number;
  value?: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
  className?: string;
}

export function TextareaFieldInput({
  label = "Release notes",
  placeholder = "Summarize key improvements and breaking changes...",
  hint = "Markdown formatting supported.",
  errorMessage,
  maxLength = 240,
  value: controlled,
  onChange,
  disabled = false,
  className,
}: TextareaFieldInputProps) {
  const id = useId();
  const [internal, setInternal] = useState(controlled ?? "");
  const val = controlled ?? internal;

  return (
    <div className={cn("w-full max-w-sm space-y-1.5", className)}>
      <div className="flex items-center justify-between">
        <label htmlFor={id} className="block text-xs font-medium text-zinc-700">
          {label}
        </label>
        <span className="font-mono text-[11px] text-zinc-400">
          {val.length}/{maxLength}
        </span>
      </div>
      <textarea
        id={id}
        rows={4}
        maxLength={maxLength}
        disabled={disabled}
        value={val}
        placeholder={placeholder}
        aria-invalid={Boolean(errorMessage) || undefined}
        onChange={(e) => {
          if (controlled === undefined) setInternal(e.target.value);
          onChange?.(e.target.value);
        }}
        className={cn(
          "w-full rounded-xl border bg-white p-3 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none",
          errorMessage
            ? "border-red-400 focus:border-red-500"
            : "border-zinc-200 focus:border-zinc-900",
          disabled && "cursor-not-allowed bg-zinc-50 opacity-60",
        )}
      />
      {errorMessage ? (
        <p role="alert" className="text-xs text-red-600">
          {errorMessage}
        </p>
      ) : (
        hint && <p className="text-xs text-zinc-500">{hint}</p>
      )}
    </div>
  );
}
