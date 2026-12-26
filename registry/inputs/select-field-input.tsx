"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export interface SelectOption {
  label: string;
  value: string;
}

export interface SelectFieldInputProps {
  label?: string;
  placeholder?: string;
  options?: SelectOption[];
  value?: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
  errorMessage?: string;
  className?: string;
}

const DEFAULT_OPTIONS: SelectOption[] = [
  { label: "Developer", value: "developer" },
  { label: "Designer", value: "designer" },
  { label: "Product Manager", value: "pm" },
  { label: "Engineering Lead", value: "lead" },
];

export function SelectFieldInput({
  label = "Role",
  placeholder = "Choose a role...",
  options = DEFAULT_OPTIONS,
  value: controlled,
  onChange,
  disabled = false,
  errorMessage,
  className,
}: SelectFieldInputProps) {
  const id = useId();
  const ref = useRef<HTMLDivElement>(null);
  const [internal, setInternal] = useState(controlled ?? "");
  const [open, setOpen] = useState(false);

  const selected = controlled ?? internal;
  const activeOption = options.find((o) => o.value === selected);

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const choose = (val: string) => {
    if (controlled === undefined) setInternal(val);
    onChange?.(val);
    setOpen(false);
  };

  return (
    <div ref={ref} className={cn("relative w-full max-w-sm space-y-1.5", className)}>
      <label htmlFor={id} className="block text-xs font-medium text-zinc-700">
        {label}
      </label>
      <button
        id={id}
        type="button"
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className={cn(
          "flex h-10 w-full cursor-pointer items-center justify-between rounded-xl border bg-white px-3 text-sm transition-colors",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900",
          errorMessage ? "border-red-400" : "border-zinc-200 hover:border-zinc-300",
          disabled && "cursor-not-allowed opacity-50",
        )}
      >
        <span className={activeOption ? "text-zinc-900" : "text-zinc-400"}>
          {activeOption?.label ?? placeholder}
        </span>
        <ChevronDown className={cn("h-4 w-4 text-zinc-400 transition-transform", open && "rotate-180")} />
      </button>

      {open && (
        <ul
          role="listbox"
          className="absolute z-20 mt-1 w-full rounded-xl border border-zinc-200 bg-white p-1 shadow-lg"
        >
          {options.map((opt) => (
            <li
              key={opt.value}
              role="option"
              aria-selected={opt.value === selected}
              onClick={() => choose(opt.value)}
              className={cn(
                "flex cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-sm",
                opt.value === selected
                  ? "bg-zinc-100 font-medium text-zinc-950"
                  : "text-zinc-700 hover:bg-zinc-50",
              )}
            >
              <span>{opt.label}</span>
              {opt.value === selected && <Check className="h-3.5 w-3.5 text-zinc-900" />}
            </li>
          ))}
        </ul>
      )}
      <input type="hidden" name={label.toLowerCase().replace(/\s+/g, "-")} value={selected} />
      {errorMessage && <p className="text-xs text-red-600">{errorMessage}</p>}
    </div>
  );
}
