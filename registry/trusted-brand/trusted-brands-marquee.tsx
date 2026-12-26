"use client";

import React from "react";
import { cn } from "@/lib/utils";

export interface TrustedBrandsMarqueeProps {
  variant?: "marquee" | "static-grid" | "boxed-partners";
  className?: string;
}

const BRANDS = [
  "Northstar",
  "Kinetix",
  "Vellum",
  "Monolith",
  "CobaltOps",
  "Arcwave",
];

export function TrustedBrandsMarquee({
  variant = "static-grid",
  className,
}: TrustedBrandsMarqueeProps) {
  return (
    <section
      aria-label="Trusted organizations"
      className={cn(
        "w-full rounded-2xl border border-zinc-200 bg-white px-6 py-8",
        className,
      )}
    >
      <p className="text-center font-mono text-[11px] uppercase tracking-widest text-zinc-500">
        Trusted by engineering teams shipping modern interfaces
      </p>

      <div
        className={cn(
          "mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6",
          variant === "marquee" && "motion-safe:animate-pulse",
        )}
      >
        {BRANDS.map((name, i) => (
          <div
            key={name}
            className={cn(
              "flex items-center justify-center gap-2 py-3 text-xs font-semibold tracking-tight text-zinc-700",
              variant === "boxed-partners" && "rounded-xl border border-zinc-200 bg-zinc-50/70 px-3",
            )}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" className="text-zinc-900">
              {i % 2 === 0 ? (
                <rect x="4" y="4" width="16" height="16" rx="4" fill="currentColor" opacity="0.85" />
              ) : (
                <circle cx="12" cy="12" r="8" fill="currentColor" opacity="0.85" />
              )}
            </svg>
            <span>{name}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
