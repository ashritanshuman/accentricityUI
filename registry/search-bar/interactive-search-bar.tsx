"use client";

import React, { useState } from "react";
import { ArrowRight, Search, X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface InteractiveSearchBarProps {
  variant?: "icon-bar" | "pill" | "category-filter" | "command-shortcut";
  placeholder?: string;
  className?: string;
}

const SUGGESTIONS = [
  "Hero Section with Orbit",
  "Sticky Glass Navbar",
  "Monthly / Yearly Pricing Table",
  "Two-Column FAQ Accordion",
  "Shopping Bag Drawer",
];

export function InteractiveSearchBar({
  variant = "icon-bar",
  placeholder = "Search components, templates, or hooks...",
  className,
}: InteractiveSearchBarProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [submitted, setSubmitted] = useState<string | null>(null);

  const filtered = query.trim()
    ? SUGGESTIONS.filter((s) => s.toLowerCase().includes(query.trim().toLowerCase()))
    : [];

  return (
    <div className={cn("w-full max-w-lg space-y-2", className)}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (query.trim()) setSubmitted(`${category}: ${query.trim()}`);
        }}
        className={cn(
          "flex h-11 items-center gap-2 border border-zinc-200 bg-white px-3 shadow-xs focus-within:border-zinc-400",
          variant === "pill" ? "rounded-full" : "rounded-xl",
        )}
      >
        <Search className="h-4 w-4 shrink-0 text-zinc-400" aria-hidden="true" />
        {variant === "category-filter" && (
          <select
            aria-label="Filter scope"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="border-r border-zinc-200 bg-transparent pr-2 text-xs font-medium text-zinc-700 focus:outline-none"
          >
            <option>All</option>
            <option>Sections</option>
            <option>Primitives</option>
            <option>Templates</option>
          </select>
        )}
        <input
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setSubmitted(null);
          }}
          placeholder={placeholder}
          aria-label="Search library"
          className="min-w-0 flex-1 bg-transparent text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none"
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSubmitted(null);
            }}
            aria-label="Clear search"
            className="rounded-md p-1 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
        {variant === "command-shortcut" ? (
          <kbd className="rounded-md border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[11px] text-zinc-500">
            ⌘K
          </kbd>
        ) : (
          <button
            type="submit"
            aria-label="Submit search"
            className={cn(
              "inline-flex h-8 items-center gap-1 bg-zinc-950 px-3 text-xs font-medium text-white hover:bg-zinc-800",
              variant === "pill" ? "rounded-full" : "rounded-lg",
            )}
          >
            Go <ArrowRight className="h-3 w-3" />
          </button>
        )}
      </form>

      {filtered.length > 0 && (
        <ul className="rounded-xl border border-zinc-200 bg-white p-1.5 text-xs shadow-md">
          {filtered.map((item) => (
            <li key={item}>
              <button
                type="button"
                onClick={() => {
                  setQuery(item);
                  setSubmitted(item);
                }}
                className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-zinc-700 hover:bg-zinc-100"
              >
                <span>{item}</span>
                <ArrowRight className="h-3 w-3 text-zinc-400" />
              </button>
            </li>
          ))}
        </ul>
      )}

      {submitted && (
        <p className="text-xs text-zinc-600">
          Executed search for <strong className="text-zinc-950">{submitted}</strong>
        </p>
      )}
    </div>
  );
}
