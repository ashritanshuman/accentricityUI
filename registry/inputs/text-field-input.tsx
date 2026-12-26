"use client";

import React, { useId, useState } from "react";
import { cn } from "@/lib/utils";

export interface TextFieldInputProps {
  label?: string;
  placeholder?: string;
  hint?: string;
  errorMessage?: string;
  required?: boolean;
  type?: string;
  value?: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
  className?: string;
}

export function TextFieldInput({
  label = "Display name",
  placeholder = "Ada Lovelace",
  hint = "Visible on your public profile and package credits.",
  errorMessage,
  required = false,
  type = "text",
  value: controlled,
  onChange,
  disabled = false,
  className,
}: TextFieldInputProps) {
  const id = useId();
  const [internal, setInternal] = useState(controlled ?? "");
  const val = controlled ?? internal;

  return (
    <div className={cn("w-full max-w-sm space-y-1.5", className)}>
      <label htmlFor={id} className="block text-xs font-medium text-zinc-700">
        {label}
        {required && <span className="ml-0.5 text-red-500">*</span>}
      </label>
      <input
        id={id}
        type={type}
        required={required}
        disabled={disabled}
        value={val}
        placeholder={placeholder}
        aria-invalid={Boolean(errorMessage) || undefined}
        onChange={(e) => {
          if (controlled === undefined) setInternal(e.target.value);
          onChange?.(e.target.value);
        }}
        className={cn(
          "h-10 w-full rounded-xl border bg-white px-3 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none",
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
