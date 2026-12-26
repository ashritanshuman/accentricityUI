"use client";

import React, { useState } from "react";
import { ChevronRight, Home } from "lucide-react";
import { cn } from "@/lib/utils";

export interface BreadcrumbTrailProps {
  variant?: "chevron" | "slash" | "modern-light" | "contained";
  className?: string;
}

const STEPS = [
  { label: "Home", href: "#home" },
  { label: "Components", href: "#components" },
  { label: "Navigation", href: "#navigation" },
  { label: "Breadcrumbs", href: "#breadcrumbs" },
];

export function BreadcrumbTrail({ variant = "chevron", className }: BreadcrumbTrailProps) {
  const [activeIndex, setActiveIndex] = useState(STEPS.length - 1);

  return (
    <nav
      aria-label="Breadcrumb"
      className={cn(
        "inline-flex flex-wrap items-center text-xs",
        variant === "contained" && "rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2",
        variant === "modern-light" && "rounded-full border border-zinc-200 bg-white px-4 py-2 shadow-xs",
        className,
      )}
    >
      <ol className="flex flex-wrap items-center gap-1.5">
        {STEPS.map((step, idx) => {
          const isCurrent = idx === activeIndex;
          return (
            <li key={step.label} className="inline-flex items-center gap-1.5">
              {idx > 0 &&
                (variant === "slash" ? (
                  <span aria-hidden="true" className="text-zinc-300">
                    /
                  </span>
                ) : (
                  <ChevronRight aria-hidden="true" className="h-3.5 w-3.5 text-zinc-400" />
                ))}
              <button
                type="button"
                aria-current={isCurrent ? "page" : undefined}
                onClick={() => setActiveIndex(idx)}
                className={cn(
                  "inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 transition-colors",
                  isCurrent
                    ? "font-semibold text-zinc-950"
                    : "text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900",
                )}
              >
                {idx === 0 && <Home className="h-3.5 w-3.5" aria-hidden="true" />}
                <span>{step.label}</span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
