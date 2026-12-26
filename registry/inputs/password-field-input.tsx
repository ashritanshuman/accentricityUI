"use client";

import React, { useId, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { cn } from "@/lib/utils";

export interface PasswordFieldInputProps {
  label?: string;
  placeholder?: string;
  hint?: string;
  errorMessage?: string;
  value?: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
  className?: string;
}

export function PasswordFieldInput({
  label = "Password",
  placeholder = "Enter at least 8 characters",
  hint,
  errorMessage,
  value: controlled,
  onChange,
  disabled = false,
  className,
}: PasswordFieldInputProps) {
  const id = useId();
  const [visible, setVisible] = useState(false);
  const [internal, setInternal] = useState(controlled ?? "");
  const val = controlled ?? internal;

  return (
    <div className={cn("w-full max-w-sm space-y-1.5", className)}>
      <label htmlFor={id} className="block text-xs font-medium text-zinc-700">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type={visible ? "text" : "password"}
          autoComplete="current-password"
          value={val}
          disabled={disabled}
          placeholder={placeholder}
          onChange={(e) => {
            if (controlled === undefined) setInternal(e.target.value);
            onChange?.(e.target.value);
          }}
          className={cn(
            "h-10 w-full rounded-xl border bg-white pl-3 pr-10 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none",
            errorMessage
              ? "border-red-400 focus:border-red-500"
              : "border-zinc-200 focus:border-zinc-900",
            disabled && "cursor-not-allowed bg-zinc-50 opacity-60",
          )}
        />
        <button
          type="button"
          disabled={disabled}
          aria-label={visible ? "Hide password" : "Show password"}
          aria-pressed={visible}
          onClick={() => setVisible((v) => !v)}
          className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700"
        >
          {visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      </div>
      {errorMessage ? (
        <p className="text-xs text-red-600">{errorMessage}</p>
      ) : (
        hint && <p className="text-xs text-zinc-500">{hint}</p>
      )}
    </div>
  );
}
