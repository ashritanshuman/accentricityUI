"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronRight, LayoutGrid, Rows3, Search, SlidersHorizontal, X } from "lucide-react";
import { CATEGORIES, resolveCategoryBySlug, type CategoryKind } from "@/data/categories";
import { COMPONENTS, type ComponentMeta } from "@/data/components";
import { filterAndSortComponents, type SortOption } from "@/lib/search";
import { cn } from "@/lib/utils";
import { SectionShowcaseCard } from "./SectionShowcaseCard";
import { LivePreviewTile } from "./LivePreviewTile";

interface CatalogExplorerProps {
  initialQuery?: string;
  initialCategory?: string | null;
  heading?: string;
  subheading?: string;
}

export function CatalogExplorer({
  initialQuery = "",
  initialCategory = null,
  heading = "UI Components & Sections",
  subheading = `Browse all ${COMPONENTS.length} responsive components and sections with instant View/Code previews in HTML (Single File CSS & JS) and React JSX.`,
}: CatalogExplorerProps) {
  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(initialCategory);
  const [selectedKind, setSelectedKind] = useState<"all" | CategoryKind>("all");
  const [sort, setSort] = useState<SortOption>("featured");
  const [onlyImplemented, setOnlyImplemented] = useState(false);
  const [layoutMode, setLayoutMode] = useState<"sections" | "grid">("sections");
  const [visibleLimit, setVisibleLimit] = useState(initialCategory ? 100 : 12);

  const activeCategoryMeta = useMemo(
    () => (selectedCategory ? resolveCategoryBySlug(selectedCategory) : undefined),
    [selectedCategory],
  );

  const visibleCategories = useMemo(
    () =>
      selectedKind === "all"
        ? CATEGORIES
        : CATEGORIES.filter((c) => c.kind === selectedKind),
    [selectedKind],
  );

  const kindSlugSet = useMemo(
    () => new Set(visibleCategories.map((c) => c.slug)),
    [visibleCategories],
  );

  const items: ComponentMeta[] = useMemo(() => {
    const base = filterAndSortComponents(COMPONENTS, query, selectedCategory, sort).filter(
      (c) => selectedKind === "all" || kindSlugSet.has(c.category),
    );
    return onlyImplemented ? base.filter((c) => c.status !== "planned") : base;
  }, [query, selectedCategory, selectedKind, kindSlugSet, sort, onlyImplemented]);

  const shownItems = items.slice(0, visibleLimit);

  return (
    <div className="space-y-6">
      {/* Breadcrumb & PrebuiltUI Category Header */}
      <div className="space-y-3 border-b border-zinc-200 pb-6">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-zinc-500">
          <Link href="/" className="hover:text-zinc-900">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-zinc-300" />
          <Link href="/components" className="hover:text-zinc-900">
            Components
          </Link>
          {activeCategoryMeta && (
            <>
              <ChevronRight className="h-3.5 w-3.5 text-zinc-300" />
              <span className="font-medium text-zinc-900">{activeCategoryMeta.name}</span>
            </>
          )}
        </nav>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-zinc-950">{heading}</h1>
            <p className="mt-1.5 max-w-2xl text-sm text-zinc-600">{subheading}</p>
          </div>
          <div className="flex items-center gap-2 font-mono text-xs text-zinc-500">
            <span className="rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1">
              {items.length} / {COMPONENTS.length} components
            </span>
          </div>
        </div>

        {/* Quick Table-of-Contents Anchor Pills (PrebuiltUI style) */}
        {shownItems.length > 0 && layoutMode === "sections" && (
          <div className="flex flex-wrap gap-1.5 pt-1" aria-label="Jump to section">
            {shownItems.slice(0, 14).map((item) => (
              <a
                key={item.slug}
                href={`#${item.slug}`}
                className="rounded-md border border-zinc-200 bg-zinc-50 px-2 py-0.5 text-[11px] font-medium text-zinc-700 hover:border-zinc-300 hover:bg-white hover:text-zinc-950"
              >
                {item.name}
              </a>
            ))}
          </div>
        )}
      </div>

      {/* Controls Bar */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setVisibleLimit(24);
            }}
            placeholder="Filter by name, tag, or behavior..."
            aria-label="Filter catalog components"
            className="h-10 w-full rounded-xl border border-zinc-200 bg-white pl-9 pr-9 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-400 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search query"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            role="group"
            aria-label="Layout mode"
            className="inline-flex items-center rounded-lg border border-zinc-200 bg-white p-0.5"
          >
            <button
              type="button"
              onClick={() => setLayoutMode("sections")}
              className={cn(
                "inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium",
                layoutMode === "sections" ? "bg-zinc-950 text-white" : "text-zinc-600 hover:text-zinc-950",
              )}
            >
              <Rows3 className="h-3.5 w-3.5" />
              Sections
            </button>
            <button
              type="button"
              onClick={() => setLayoutMode("grid")}
              className={cn(
                "inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium",
                layoutMode === "grid" ? "bg-zinc-950 text-white" : "text-zinc-600 hover:text-zinc-950",
              )}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              Grid
            </button>
          </div>

          <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700">
            <input
              type="checkbox"
              checked={onlyImplemented}
              onChange={(e) => setOnlyImplemented(e.target.checked)}
              className="rounded border-zinc-300 text-zinc-900"
            />
            Ready only
          </label>

          <div className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-xs text-zinc-600">
            <SlidersHorizontal className="h-3.5 w-3.5 text-zinc-400" />
            <select
              aria-label="Sort components"
              value={sort}
              onChange={(e) => setSort(e.target.value as SortOption)}
              className="bg-transparent font-medium text-zinc-800 focus:outline-none"
            >
              <option value="featured">Featured first</option>
              <option value="az">Name (A–Z)</option>
              <option value="za">Name (Z–A)</option>
              <option value="recent">Recently added</option>
            </select>
          </div>
        </div>
      </div>

      {/* Type Filter Chips */}
      {!initialCategory && (
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by component type">
            {(
              [
                ["all", "All Types"],
                ["section", "Page Sections"],
                ["primitive", "UI Primitives"],
                ["widget", "Widgets"],
                ["mockup", "Device Mockups"],
                ["background", "Backgrounds"],
              ] as const
            ).map(([k, lbl]) => (
              <button
                key={k}
                type="button"
                onClick={() => {
                  setSelectedKind(k);
                  setSelectedCategory(null);
                  setVisibleLimit(12);
                }}
                className={cn(
                  "rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors",
                  selectedKind === k
                    ? "border-teal-700 bg-teal-700 text-white"
                    : "border-zinc-200 bg-zinc-50 text-zinc-700 hover:bg-zinc-100",
                )}
              >
                {lbl}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by category">
            <button
              type="button"
              onClick={() => {
                setSelectedCategory(null);
                setVisibleLimit(12);
              }}
              className={cn(
                "rounded-full border px-3 py-1 text-xs font-medium transition-colors",
                selectedCategory === null
                  ? "border-zinc-900 bg-zinc-900 text-white"
                  : "border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-50",
              )}
            >
              All ({COMPONENTS.length})
            </button>
            {visibleCategories.slice(0, 18).map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat.slug);
                  setVisibleLimit(100);
                }}
                className={cn(
                  "rounded-full border px-3 py-1 text-xs font-medium transition-colors",
                  selectedCategory === cat.slug
                    ? "border-zinc-900 bg-zinc-900 text-white"
                    : "border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-50",
                )}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Results Area */}
      {items.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-zinc-300 bg-zinc-50/70 px-6 py-14 text-center">
          <p className="text-sm font-medium text-zinc-900">No matching components</p>
          <p className="mt-1 text-xs text-zinc-500">
            Try clearing your search filter or switching categories.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedCategory(initialCategory);
              setSelectedKind("all");
              setOnlyImplemented(false);
            }}
            className="mt-4 rounded-lg border border-zinc-200 bg-white px-3.5 py-1.5 text-xs font-medium text-zinc-800 hover:bg-zinc-100"
          >
            Reset filters
          </button>
        </div>
      ) : layoutMode === "sections" ? (
        <div className="space-y-10">
          {shownItems.map((item) => (
            <SectionShowcaseCard key={item.slug} item={item} />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {shownItems.map((item) => (
            <Link
              key={item.slug}
              href={`/components/${item.slug}`}
              className="group flex min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200/90 bg-white p-4 transition-all hover:border-zinc-300 hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
            >
              <div className="min-w-0 space-y-3">
                <LivePreviewTile slug={item.slug} isFullWidth={item.isFullWidth} />
                <div>
                  <h2 className="text-sm font-semibold text-zinc-950 group-hover:text-teal-700">
                    {item.name}
                  </h2>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-zinc-500">
                    {item.description}
                  </p>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-zinc-100 pt-3 text-[11px] text-zinc-400">
                <span className="font-mono uppercase">{item.category}</span>
                <span className="inline-flex items-center gap-1 font-medium text-zinc-600 group-hover:text-zinc-950">
                  Open Playground <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* Progressive Load More */}
      {items.length > shownItems.length && (
        <div className="flex items-center justify-center gap-3 border-t border-zinc-200 pt-6">
          <button
            type="button"
            onClick={() => setVisibleLimit((v) => v + 24)}
            className="rounded-xl border border-zinc-200 bg-white px-5 py-2.5 text-xs font-semibold text-zinc-900 shadow-xs hover:bg-zinc-50"
          >
            Load 24 more ({items.length - shownItems.length} remaining)
          </button>
          {items.length - shownItems.length > 24 && (
            <button
              type="button"
              onClick={() => setVisibleLimit(items.length)}
              className="rounded-xl bg-zinc-950 px-5 py-2.5 text-xs font-semibold text-white hover:bg-zinc-800"
            >
              Show all {items.length}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
