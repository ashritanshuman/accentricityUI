"use client";

import React from "react";
import { ArrowLeft, Compass, Home } from "lucide-react";
import { cn } from "@/lib/utils";

export interface Error404SectionProps {
  variant?: "dark-cosmic" | "action-cards" | "minimal";
  className?: string;
}

export function Error404Section({
  variant = "action-cards",
  className,
}: Error404SectionProps) {
  const dark = variant === "dark-cosmic";

  return (
    <section
      aria-label="404 Not Found"
      className={cn(
        "w-full rounded-3xl border px-6 py-16 text-center",
        dark ? "border-white/10 bg-zinc-950 text-white" : "border-zinc-200 bg-white text-zinc-950",
        className,
      )}
    >
      <p className="font-mono text-xs font-semibold uppercase tracking-widest text-teal-600">Error 404</p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-5xl">Page not found</h2>
      <p className={cn("mx-auto mt-3 max-w-md text-xs leading-relaxed sm:text-sm", dark ? "text-zinc-400" : "text-zinc-600")}>
        The route or archived documentation page you requested could not be located. Jump back to a verified destination below.
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          className={cn(
            "inline-flex h-10 items-center gap-2 rounded-xl px-4 text-xs font-semibold",
            dark ? "bg-white text-zinc-950" : "bg-zinc-950 text-white",
          )}
        >
          <Home className="h-3.5 w-3.5" /> Return Home
        </button>
        <button
          type="button"
          className={cn(
            "inline-flex h-10 items-center gap-2 rounded-xl border px-4 text-xs font-medium",
            dark ? "border-white/15 text-zinc-200 hover:bg-white/10" : "border-zinc-200 text-zinc-700 hover:bg-zinc-50",
          )}
        >
          {variant === "minimal" ? <ArrowLeft className="h-3.5 w-3.5" /> : <Compass className="h-3.5 w-3.5" />}
          Browse Catalog
        </button>
      </div>
    </section>
  );
}
