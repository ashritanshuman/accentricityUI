"use client";

import React, { useId, useState } from "react";
import { cn } from "@/lib/utils";

export interface InputGroupFieldProps {
  label?: string;
  prefix?: string;
  suffix?: string;
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
  errorMessage?: string;
  className?: string;
}

export function InputGroupField({
  label = "Project domain",
  prefix = "https://",
  suffix = ".openui.dev",
  placeholder = "my-workspace",
  value: controlled,
  onChange,
  disabled = false,
  errorMessage,
  className,
}: InputGroupFieldProps) {
  const id = useId();
  const [internal, setInternal] = useState(controlled ?? "");
  const val = controlled ?? internal;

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
        {prefix && (
          <span className="flex h-full items-center border-r border-zinc-200 bg-zinc-50 px-3 font-mono text-xs text-zinc-500">
            {prefix}
          </span>
        )}
        <input
          id={id}
          type="text"
          value={val}
          disabled={disabled}
          placeholder={placeholder}
          onChange={(e) => {
            if (controlled === undefined) setInternal(e.target.value);
            onChange?.(e.target.value);
          }}
          className="h-full min-w-0 flex-1 bg-transparent px-3 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none"
        />
        {suffix && (
          <span className="flex h-full items-center border-l border-zinc-200 bg-zinc-50 px-3 font-mono text-xs text-zinc-500">
            {suffix}
          </span>
        )}
      </div>
      {errorMessage && <p className="text-xs text-red-600">{errorMessage}</p>}
    </div>
  );
}
