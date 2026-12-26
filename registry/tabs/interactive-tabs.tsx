"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";

export interface InteractiveTabsProps {
  variant?: "underline-indicator" | "pill-switch" | "bordered-select" | "simple";
  className?: string;
}

const TABS = [
  {
    id: "overview",
    label: "Overview",
    content: "All primitives expose native ARIA roles, controlled & uncontrolled support, and zero style leakage.",
  },
  {
    id: "tokens",
    label: "Design Tokens",
    content: "Semantic surface, ink, border, radius, and z-index CSS custom properties theme cleanly in light or dark mode.",
  },
  {
    id: "examples",
    label: "Usage Notes",
    content: "Copy TSX directly or install only lucide-react, clsx, and tailwind-merge with full Next.js App Router compatibility.",
  },
];

export function InteractiveTabs({
  variant = "underline-indicator",
  className,
}: InteractiveTabsProps) {
  const [activeId, setActiveId] = useState(TABS[0].id);
  const current = TABS.find((t) => t.id === activeId) ?? TABS[0];

  const onKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      setActiveId(TABS[(idx + 1) % TABS.length].id);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      setActiveId(TABS[(idx - 1 + TABS.length) % TABS.length].id);
    }
  };

  return (
    <div className={cn("w-full max-w-lg space-y-3", className)}>
      <div
        role="tablist"
        aria-label="Documentation tabs"
        className={cn(
          "flex flex-wrap gap-1",
          variant === "underline-indicator" && "border-b border-zinc-200 gap-4",
          variant === "pill-switch" && "inline-flex rounded-full border border-zinc-200 bg-zinc-100 p-1",
          variant === "bordered-select" && "rounded-xl border border-zinc-200 bg-zinc-50 p-1",
        )}
      >
        {TABS.map((tab, idx) => {
          const active = tab.id === activeId;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveId(tab.id)}
              onKeyDown={(e) => onKeyDown(e, idx)}
              className={cn(
                "text-xs font-medium transition-all focus-visible:outline-2 focus-visible:outline-zinc-900",
                variant === "underline-indicator" &&
                  cn(
                    "border-b-2 pb-2.5 pt-1",
                    active ? "border-zinc-950 text-zinc-950" : "border-transparent text-zinc-500 hover:text-zinc-800",
                  ),
                variant === "pill-switch" &&
                  cn(
                    "rounded-full px-3.5 py-1.5",
                    active ? "bg-white text-zinc-950 shadow-xs" : "text-zinc-600 hover:text-zinc-950",
                  ),
                variant === "bordered-select" &&
                  cn(
                    "rounded-lg px-3 py-1.5",
                    active ? "bg-white font-semibold text-zinc-950 ring-1 ring-zinc-200" : "text-zinc-600",
                  ),
                variant === "simple" &&
                  cn(
                    "rounded-lg px-3 py-1.5",
                    active ? "bg-zinc-950 text-white" : "text-zinc-600 hover:bg-zinc-100",
                  ),
              )}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        className="rounded-xl border border-zinc-200 bg-white p-4 text-xs leading-relaxed text-zinc-700 shadow-xs"
      >
        {current.content}
      </div>
    </div>
  );
}
