"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Layers, Search, Sparkles, X } from "lucide-react";
import { TEMPLATES } from "@/data/templates";
import { cn } from "@/lib/utils";

const CATEGORIES = ["All", ...Array.from(new Set(TEMPLATES.map((t) => t.category)))];

export function TemplatesDirectory() {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [themeFilter, setThemeFilter] = useState<"all" | "light" | "dark">("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TEMPLATES.filter((t) => {
      if (selectedCategory !== "All" && t.category !== selectedCategory) return false;
      if (themeFilter !== "all" && t.theme !== themeFilter) return false;
      if (!q) return true;
      return (
        t.name.toLowerCase().includes(q) ||
        t.tagline.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        t.tags.some((tag) => tag.toLowerCase().includes(q))
      );
    });
  }, [query, selectedCategory, themeFilter]);

  return (
    <div className="space-y-8">
      <div className="space-y-3 border-b border-zinc-200 pb-6">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-700">
          <Sparkles className="h-3.5 w-3.5 text-teal-600" />
          <span>{TEMPLATES.length} Full-Page Templates · 100% Free &amp; MIT Licensed</span>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">
              Website Templates
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm text-zinc-600">
              Complete, responsive, multi-section Next.js &amp; React templates across SaaS, AI Agents,
              Agency, Portfolio, E-Commerce, Healthcare, Hospitality, and Analytics.
            </p>
          </div>
          <span className="shrink-0 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1 font-mono text-xs text-zinc-600">
            {filtered.length} / {TEMPLATES.length} shown
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by industry, niche, or stack tag..."
            aria-label="Search templates"
            className="h-10 w-full rounded-xl border border-zinc-200 bg-white pl-9 pr-9 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-400 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear template search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-1 rounded-xl border border-zinc-200 bg-white p-1" role="group" aria-label="Filter by theme mode">
          {(["all", "light", "dark"] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setThemeFilter(mode)}
              className={cn(
                "rounded-lg px-3 py-1 text-xs font-medium capitalize transition-colors",
                themeFilter === mode ? "bg-zinc-950 text-white" : "text-zinc-600 hover:bg-zinc-50",
              )}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter templates by category">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={cn(
              "rounded-full border px-3 py-1 text-xs font-medium transition-colors",
              selectedCategory === cat
                ? "border-zinc-950 bg-zinc-950 text-white"
                : "border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-50",
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((tmpl) => (
          <Link
            key={tmpl.slug}
            href={`/templates/${tmpl.slug}`}
            className="group flex min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-md"
          >
            <div className="min-w-0">
              <div
                className={cn(
                  "flex h-28 min-w-0 flex-col justify-between overflow-hidden rounded-xl border p-3.5",
                  tmpl.theme === "dark"
                    ? "border-white/10 bg-zinc-950 text-white"
                    : "border-zinc-200 bg-zinc-50/70 text-zinc-950",
                )}
              >
                <div className="flex min-w-0 items-center justify-between gap-2 text-[10px] font-mono">
                  <span className="inline-flex min-w-0 items-center gap-1.5 truncate">
                    <span
                      style={{ backgroundColor: tmpl.accentHex }}
                      className="inline-block h-2.5 w-2.5 shrink-0 rounded-full"
                    />
                    <span className="truncate">{tmpl.category}</span>
                  </span>
                  <span className="shrink-0 uppercase opacity-70">{tmpl.theme}</span>
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">{tmpl.name}</p>
                  <p className="truncate text-[11px] opacity-75">{tmpl.tagline}</p>
                </div>
              </div>

              <p className="mt-4 line-clamp-2 text-xs leading-relaxed text-zinc-600">
                {tmpl.description}
              </p>

              <div className="mt-3 flex flex-wrap gap-1">
                {tmpl.sections.slice(0, 4).map((sec) => (
                  <span
                    key={sec}
                    className="rounded-md bg-zinc-100 px-2 py-0.5 text-[10px] font-medium text-zinc-700"
                  >
                    {sec}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-zinc-100 pt-3 text-xs font-medium text-zinc-900">
              <span className="inline-flex items-center gap-1 text-zinc-500">
                <Layers className="h-3.5 w-3.5" /> {tmpl.sections.length} sections
              </span>
              <span className="inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                Open Live Template <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
