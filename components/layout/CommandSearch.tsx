"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { ArrowRight, Search, X } from "lucide-react";
import { COMPONENTS } from "@/data/components";
import { TEMPLATES } from "@/data/templates";
import { filterAndSortComponents } from "@/lib/search";
import { cn } from "@/lib/utils";

export function CommandSearch() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (open) {
      setActiveIndex(0);
      const t = setTimeout(() => inputRef.current?.focus(), 20);
      return () => clearTimeout(t);
    }
  }, [open]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const compResults = filterAndSortComponents(COMPONENTS, query, null, "featured")
      .slice(0, 8)
      .map((c) => ({
        href: `/components/${c.slug}`,
        slug: c.slug,
        name: c.name,
        badge: c.category,
        description: c.description,
      }));
    const tmplResults = TEMPLATES.filter(
      (t) =>
        !q ||
        t.name.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        t.tags.some((tag) => tag.toLowerCase().includes(q)),
    )
      .slice(0, q ? 4 : 2)
      .map((t) => ({
        href: `/templates/${t.slug}`,
        slug: t.slug,
        name: t.name,
        badge: "template",
        description: t.tagline,
      }));
    return [...compResults, ...tmplResults].slice(0, 10);
  }, [query]);

  const navigateTo = (href: string) => {
    setOpen(false);
    setQuery("");
    router.push(href);
  };

  const onInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => (results.length ? (i + 1) % results.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => (results.length ? (i - 1 + results.length) % results.length : 0));
    } else if (e.key === "Enter" && results[activeIndex]) {
      e.preventDefault();
      navigateTo(results[activeIndex].href);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Search components (Control K)"
        className="flex h-9 w-full max-w-xs items-center justify-between gap-3 rounded-lg border border-zinc-200 bg-zinc-50/80 px-3 text-sm text-zinc-500 transition-colors hover:border-zinc-300 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
      >
        <span className="flex items-center gap-2 truncate">
          <Search className="h-3.5 w-3.5 shrink-0 text-zinc-400" />
          <span className="truncate">Search {COMPONENTS.length} components...</span>
        </span>
        <kbd className="hidden rounded border border-zinc-200 bg-white px-1.5 py-0.5 text-[11px] font-medium text-zinc-500 sm:inline-flex">
          Ctrl K
        </kbd>
      </button>

      {open &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Search components"
            className="fixed inset-0 z-50 flex items-start justify-center bg-zinc-950/35 p-4 pt-16 backdrop-blur-md sm:pt-24"
            onClick={() => setOpen(false)}
          >
            <div
              className="w-full max-w-xl overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3 border-b border-zinc-200 px-4 py-3">
                <Search className="h-4 w-4 shrink-0 text-zinc-400" />
                <input
                  ref={inputRef}
                  type="search"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setActiveIndex(0);
                  }}
                  onKeyDown={onInputKeyDown}
                  placeholder="Type a component, category, or tag (e.g. cart, otp, clock)..."
                  aria-label="Search components query"
                  className="w-full bg-transparent text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close search dialog"
                  className="rounded-md p-1 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="max-h-80 overflow-y-auto p-2" role="listbox">
                {results.length === 0 ? (
                  <p className="px-4 py-8 text-center text-sm text-zinc-500">
                    No components match &ldquo;{query}&rdquo;.
                  </p>
                ) : (
                  results.map((item, idx) => (
                    <button
                      key={item.href}
                      type="button"
                      role="option"
                      aria-selected={idx === activeIndex}
                      onClick={() => navigateTo(item.href)}
                      onMouseEnter={() => setActiveIndex(idx)}
                      className={cn(
                        "flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition-colors",
                        idx === activeIndex ? "bg-zinc-100 text-zinc-950" : "text-zinc-700 hover:bg-zinc-50",
                      )}
                    >
                      <div className="min-w-0 pr-3">
                        <div className="flex items-center gap-2">
                          <span className="truncate text-sm font-medium">{item.name}</span>
                          <span className="rounded-full border border-zinc-200 bg-white px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-zinc-500">
                            {item.badge}
                          </span>
                        </div>
                        <p className="mt-0.5 truncate text-xs text-zinc-500">{item.description}</p>
                      </div>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-zinc-400" />
                    </button>
                  ))
                )}
              </div>

              <div className="flex items-center justify-between border-t border-zinc-100 bg-zinc-50 px-4 py-2 text-[11px] text-zinc-500">
                <span>Use ↑↓ to navigate, Enter to open</span>
                <span>Esc to close</span>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
