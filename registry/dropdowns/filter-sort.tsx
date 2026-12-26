"use client";

import React, { useState } from "react";
import { ArrowUpDown, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export interface FilterSortProps {
  options?: string[];
  defaultOption?: string;
  onChange?: (value: string) => void;
  className?: string;
}

const DEFAULT_OPTS = ["Most Popular", "Newest First", "Alphabetical (A–Z)", "Recently Updated"];

export function FilterSort({
  options = DEFAULT_OPTS,
  defaultOption = options[0],
  onChange,
  className,
}: FilterSortProps) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(defaultOption);

  return (
    <div className={cn("relative w-56", className)}>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className={cn(
          "flex h-10 w-full cursor-pointer items-center justify-between border border-zinc-200 bg-white px-3 text-xs font-medium text-zinc-800 transition-colors hover:border-zinc-300",
          open ? "rounded-t-xl border-b-zinc-100" : "rounded-xl",
        )}
      >
        <span className="flex items-center gap-2 truncate">
          <ArrowUpDown className="h-3.5 w-3.5 text-zinc-400" />
          {selected}
        </span>
        <ChevronDown className={cn("h-3.5 w-3.5 text-zinc-400 transition-transform", open && "rotate-180")} />
      </button>

      {open && (
        <ul
          role="listbox"
          className="absolute z-20 w-full overflow-hidden rounded-b-xl border border-t-0 border-zinc-200 bg-white py-1 shadow-md"
        >
          {options.map((opt) => {
            const active = opt === selected;
            return (
              <li
                key={opt}
                role="option"
                aria-selected={active}
                onClick={() => {
                  setSelected(opt);
                  onChange?.(opt);
                  setOpen(false);
                }}
                className={cn(
                  "cursor-pointer border-l-2 px-3 py-2 text-xs transition-colors",
                  active
                    ? "border-l-zinc-900 bg-zinc-50 font-semibold text-zinc-950"
                    : "border-l-transparent text-zinc-600 hover:bg-zinc-50",
                )}
              >
                {opt}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
