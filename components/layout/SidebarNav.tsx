"use client";

import React, { useMemo, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, X } from "lucide-react";
import { CATEGORIES, type CategoryMeta } from "@/data/categories";
import { COMPONENTS, getComponentsByCategory } from "@/data/components";
import { TEMPLATES } from "@/data/templates";
import { cn } from "@/lib/utils";

interface SidebarNavProps {
  open: boolean;
  onClose: () => void;
}

export function SidebarNav({ open, onClose }: SidebarNavProps) {
  const pathname = usePathname();
  const [filter, setFilter] = useState("");

  const activeComponent = useMemo(() => {
    if (!pathname.startsWith("/components/")) return null;
    const slug = pathname.replace("/components/", "").split("/")[0];
    return COMPONENTS.find((c) => c.slug === slug) ?? null;
  }, [pathname]);

  const countsByCategory = useMemo(() => {
    const map: Record<string, number> = {};
    for (const c of CATEGORIES) {
      map[c.slug] = getComponentsByCategory(c.slug).length;
    }
    return map;
  }, []);

  const filteredCategories = useMemo(() => {
    const q = filter.trim().toLowerCase();
    if (!q) return CATEGORIES;
    return CATEGORIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.slug.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q),
    );
  }, [filter]);

  const sectionsGroup = useMemo(
    () =>
      filteredCategories
        .filter((c) => c.kind === "section")
        .sort((a, b) => a.name.localeCompare(b.name)),
    [filteredCategories],
  );

  const componentsGroup = useMemo(
    () =>
      filteredCategories
        .filter((c) => c.kind !== "section")
        .sort((a, b) => a.name.localeCompare(b.name)),
    [filteredCategories],
  );

  const renderCategoryList = (list: CategoryMeta[]) => (
    <ul className="space-y-0.5">
      {list.map((cat) => {
        const count = countsByCategory[cat.slug] ?? 0;
        const catHref = `/categories/${cat.slug}`;
        const isCatActive =
          pathname === catHref ||
          pathname === `/components/category/${cat.referenceSlug}` ||
          activeComponent?.category === cat.slug;
        return (
          <li key={cat.slug}>
            <Link
              href={catHref}
              onClick={onClose}
              className={cn(
                "flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-xs transition-colors",
                isCatActive
                  ? "bg-zinc-950 font-medium text-white"
                  : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950",
              )}
            >
              <span className="flex min-w-0 items-center gap-1.5">
                <span className="truncate">{cat.name}</span>
                {cat.isNew && !isCatActive && (
                  <span className="rounded bg-teal-50 px-1 py-0.2 font-mono text-[9px] font-semibold uppercase text-teal-700">
                    New
                  </span>
                )}
              </span>
              <span
                className={cn(
                  "shrink-0 font-mono text-[10px]",
                  isCatActive ? "text-zinc-300" : "text-zinc-400",
                )}
              >
                {count}
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );

  const navContent = (
    <nav aria-label="Component documentation" className="space-y-5 pb-12">
      {/* Sidebar Search Input (PrebuiltUI style) */}
      <div className="relative">
        <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
        <input
          type="search"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          placeholder="Search components..."
          aria-label="Search sidebar categories"
          className="h-9 w-full rounded-lg border border-zinc-200 bg-zinc-50/70 pl-8 pr-7 text-xs text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-400 focus:bg-white focus:outline-none"
        />
        {filter && (
          <button
            type="button"
            onClick={() => setFilter("")}
            aria-label="Clear sidebar filter"
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-zinc-400 hover:text-zinc-700"
          >
            <X className="h-3 w-3" />
          </button>
        )}
      </div>

      {/* Directory Links */}
      <div>
        <p className="mb-1.5 px-2 text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
          Directory
        </p>
        <ul className="space-y-0.5">
          <li>
            <Link
              href="/components"
              onClick={onClose}
              className={cn(
                "flex items-center justify-between rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors",
                pathname === "/components"
                  ? "bg-zinc-950 text-white"
                  : "text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950",
              )}
            >
              <span>All Components</span>
              <span className={cn("font-mono text-[10px]", pathname === "/components" ? "text-zinc-300" : "text-zinc-400")}>
                {COMPONENTS.length}
              </span>
            </Link>
          </li>
          <li>
            <Link
              href="/templates"
              onClick={onClose}
              className={cn(
                "flex items-center justify-between rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors",
                pathname.startsWith("/templates")
                  ? "bg-zinc-950 text-white"
                  : "text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950",
              )}
            >
              <span>Website Templates</span>
              <span className={cn("font-mono text-[10px]", pathname.startsWith("/templates") ? "text-zinc-300" : "text-zinc-400")}>
                {TEMPLATES.length}
              </span>
            </Link>
          </li>
          <li>
            <Link
              href="/playground"
              onClick={onClose}
              className={cn(
                "block rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors",
                pathname === "/playground"
                  ? "bg-zinc-950 text-white"
                  : "text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950",
              )}
            >
              Live Playground
            </Link>
          </li>
          <li>
            <Link
              href="/devices"
              onClick={onClose}
              className={cn(
                "block rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors",
                pathname === "/devices"
                  ? "bg-zinc-950 text-white"
                  : "text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950",
              )}
            >
              Device Studio
            </Link>
          </li>
        </ul>
      </div>

      {/* Sections Group */}
      {sectionsGroup.length > 0 && (
        <div>
          <p className="mb-1.5 px-2 text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
            Sections ({sectionsGroup.length})
          </p>
          {renderCategoryList(sectionsGroup)}
        </div>
      )}

      {/* Components & Primitives Group */}
      {componentsGroup.length > 0 && (
        <div>
          <p className="mb-1.5 px-2 text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
            Components ({componentsGroup.length})
          </p>
          {renderCategoryList(componentsGroup)}
        </div>
      )}

      {filteredCategories.length === 0 && (
        <p className="px-2 text-xs text-zinc-400">No categories match &ldquo;{filter}&rdquo;.</p>
      )}
    </nav>
  );

  return (
    <>
      <aside className="hidden w-64 shrink-0 border-r border-zinc-200/80 pr-4 pt-6 lg:block">
        <div className="sticky top-20 max-h-[calc(100vh-5.5rem)] overflow-y-auto pr-1">
          {navContent}
        </div>
      </aside>

      {open &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="fixed inset-0 z-50 flex lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Component navigation menu"
          >
            <div className="fixed inset-0 bg-zinc-950/35 backdrop-blur-xs" onClick={onClose} />
            <div className="relative z-10 flex h-full w-72 max-w-[85vw] flex-col bg-white p-4 shadow-xl">
              <div className="mb-4 flex items-center justify-between border-b border-zinc-200 pb-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  Components
                </span>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close navigation menu"
                  className="rounded-lg p-1 text-zinc-500 hover:bg-zinc-100"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto pr-1">{navContent}</div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
