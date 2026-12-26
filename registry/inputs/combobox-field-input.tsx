"use client";

import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import { Check, ChevronsUpDown } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ComboboxOption {
  label: string;
  value: string;
}

export interface ComboboxFieldInputProps {
  label?: string;
  placeholder?: string;
  options?: ComboboxOption[];
  value?: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
  errorMessage?: string;
  className?: string;
}

const DEFAULT_OPTIONS: ComboboxOption[] = [
  { label: "Next.js App Router", value: "nextjs" },
  { label: "Remix", value: "remix" },
  { label: "Astro", value: "astro" },
  { label: "Vite + React", value: "vite" },
  { label: "TanStack Start", value: "tanstack" },
];

export function ComboboxFieldInput({
  label = "Framework",
  placeholder = "Search frameworks...",
  options = DEFAULT_OPTIONS,
  value: controlled,
  onChange,
  disabled = false,
  errorMessage,
  className,
}: ComboboxFieldInputProps) {
  const id = useId();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [internalVal, setInternalVal] = useState(controlled ?? "");
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const selectedVal = controlled ?? internalVal;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? options.filter((o) => o.label.toLowerCase().includes(q)) : options;
  }, [options, query]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  const selectOption = (opt: ComboboxOption) => {
    if (controlled === undefined) setInternalVal(opt.value);
    onChange?.(opt.value);
    setQuery(opt.label);
    setOpen(false);
  };

  return (
    <div ref={wrapperRef} className={cn("relative w-full max-w-sm space-y-1.5", className)}>
      <label htmlFor={id} className="block text-xs font-medium text-zinc-700">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type="text"
          role="combobox"
          aria-expanded={open}
          aria-controls={`${id}-listbox`}
          aria-autocomplete="list"
          disabled={disabled}
          value={open ? query : options.find((o) => o.value === selectedVal)?.label ?? query}
          placeholder={placeholder}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
            setActiveIndex(0);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setOpen(true);
              setActiveIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setActiveIndex((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
            } else if (e.key === "Enter" && open && filtered[activeIndex]) {
              e.preventDefault();
              selectOption(filtered[activeIndex]);
            } else if (e.key === "Escape") {
              setOpen(false);
            }
          }}
          className={cn(
            "h-10 w-full rounded-xl border bg-white pl-3 pr-9 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none",
            errorMessage ? "border-red-400 focus:border-red-500" : "border-zinc-200 focus:border-zinc-900",
            disabled && "cursor-not-allowed bg-zinc-50 opacity-60",
          )}
        />
        <button
          type="button"
          tabIndex={-1}
          disabled={disabled}
          aria-label="Toggle options"
          onClick={() => setOpen((o) => !o)}
          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-700"
        >
          <ChevronsUpDown className="h-4 w-4" />
        </button>
      </div>

      {open && (
        <ul
          id={`${id}-listbox`}
          role="listbox"
          className="absolute z-20 mt-1 max-h-52 w-full overflow-y-auto rounded-xl border border-zinc-200 bg-white p-1 shadow-lg"
        >
          {filtered.length === 0 ? (
            <li className="px-3 py-2 text-xs text-zinc-500">No matches found</li>
          ) : (
            filtered.map((opt, idx) => (
              <li
                key={opt.value}
                role="option"
                aria-selected={selectedVal === opt.value}
                onMouseDown={() => selectOption(opt)}
                className={cn(
                  "flex cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-sm",
                  idx === activeIndex ? "bg-zinc-100 text-zinc-950" : "text-zinc-700 hover:bg-zinc-50",
                )}
              >
                <span>{opt.label}</span>
                {selectedVal === opt.value && <Check className="h-3.5 w-3.5 text-zinc-900" />}
              </li>
            ))
          )}
        </ul>
      )}
      <input type="hidden" name={label.toLowerCase().replace(/\s+/g, "-")} value={selectedVal} />
      {errorMessage && <p className="text-xs text-red-600">{errorMessage}</p>}
    </div>
  );
}
