"use client";

import React, { useState } from "react";
import { PackageCheck, RotateCcw, Sparkles, Tag, X } from "lucide-react";
import { cn } from "@/lib/utils";

export type BadgeVariant =
  | "offer"
  | "order-tracking"
  | "subscription"
  | "version"
  | "live-dot"
  | "removable";

export interface StatusPillBadgeProps {
  variant?: BadgeVariant;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function StatusPillBadge({
  variant = "offer",
  label,
  accentColor,
  className,
}: StatusPillBadgeProps) {
  const [chips, setChips] = useState(["React 19", "Tailwind v4", "MIT Licensed", "Accessible"]);

  if (variant === "removable") {
    return (
      <div className={cn("flex flex-wrap items-center gap-2", className)}>
        {chips.map((chip) => (
          <span
            key={chip}
            className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white py-1 pl-3 pr-2 text-xs font-medium text-zinc-800 shadow-xs"
          >
            <span>{chip}</span>
            <button
              type="button"
              onClick={() => setChips((prev) => prev.filter((c) => c !== chip))}
              aria-label={`Remove ${chip} badge`}
              className="rounded-full p-0.5 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-800"
            >
              <X className="h-3 w-3" />
            </button>
          </span>
        ))}
        {chips.length === 0 && (
          <button
            type="button"
            onClick={() => setChips(["React 19", "Tailwind v4", "MIT Licensed", "Accessible"])}
            className="inline-flex items-center gap-1 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-700 hover:bg-zinc-100"
          >
            <RotateCcw className="h-3 w-3" /> Restore badges
          </button>
        )}
      </div>
    );
  }

  return (
    <div className={cn("flex flex-wrap items-center gap-2.5", className)}>
      {(variant === "offer" || !variant) && (
        <span
          style={accentColor ? { borderColor: accentColor, color: accentColor } : undefined}
          className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800"
        >
          <Sparkles className="h-3.5 w-3.5" />
          {label || "Limited Release · 100% Open Source"}
        </span>
      )}

      {variant === "order-tracking" && (
        <span className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-800">
          <PackageCheck className="h-3.5 w-3.5 text-emerald-600" />
          {label || "Out for delivery · ETA 2:40 PM"}
        </span>
      )}

      {variant === "subscription" && (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-zinc-900 px-3 py-1 text-xs font-medium text-white">
          <Tag className="h-3 w-3 text-teal-300" />
          {label || "Annual Plan · Renews Nov 12"}
        </span>
      )}

      {variant === "version" && (
        <span className="inline-flex items-center gap-2 rounded-md border border-zinc-200 bg-white px-2.5 py-1 font-mono text-xs font-semibold text-zinc-800">
          <span className="rounded bg-zinc-900 px-1.5 py-0.5 text-[10px] text-white">v4.2</span>
          <span>{label || "Latest Release"}</span>
        </span>
      )}

      {variant === "live-dot" && (
        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-900">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:animate-none" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" />
          </span>
          {label || "All systems operational"}
        </span>
      )}
    </div>
  );
}
