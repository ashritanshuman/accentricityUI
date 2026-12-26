"use client";

import React, { useId, useState } from "react";
import { Search, X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface SearchInputProps {
  label?: string;
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
  className?: string;
}

export function SearchInput({
  label = "Search",
  placeholder = "Search documentation...",
  value: controlled,
  onChange,
  disabled = false,
  className,
}: SearchInputProps) {
  const id = useId();
  const [internal, setInternal] = useState(controlled ?? "");
  const val = controlled ?? internal;

  const update = (next: string) => {
    if (controlled === undefined) setInternal(next);
    onChange?.(next);
  };

  return (
    <div className={cn("w-full max-w-sm space-y-1.5", className)}>
      {label && (
        <label htmlFor={id} className="block text-xs font-medium text-zinc-700">
          {label}
        </label>
      )}
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
        <input
          id={id}
          type="search"
          value={val}
          disabled={disabled}
          placeholder={placeholder}
          onChange={(e) => update(e.target.value)}
          className={cn(
            "h-10 w-full rounded-xl border border-zinc-200 bg-white pl-9 pr-9 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:outline-none [&::-webkit-search-cancel-button]:hidden",
            disabled && "cursor-not-allowed bg-zinc-50 opacity-60",
          )}
        />
        {val && !disabled && (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => update("")}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
