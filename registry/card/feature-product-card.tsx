"use client";

import React, { useState } from "react";
import { ArrowUpRight, Heart, ShoppingBag, Sparkles, Star } from "lucide-react";
import { cn } from "@/lib/utils";

export interface FeatureProductCardProps {
  variant?: "product" | "gradient-border" | "experience" | "profile-rounded" | "metric";
  accentColor?: string;
  className?: string;
}

export function FeatureProductCard({
  variant = "product",
  accentColor = "#0f766e",
  className,
}: FeatureProductCardProps) {
  const [liked, setLiked] = useState(false);
  const [added, setAdded] = useState(false);

  if (variant === "gradient-border") {
    return (
      <div className={cn("w-full max-w-sm rounded-2xl bg-gradient-to-br from-teal-400 via-indigo-500 to-rose-400 p-[1.5px] shadow-md", className)}>
        <div className="rounded-[15px] bg-white p-6">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-zinc-100 px-2.5 py-1 text-[11px] font-semibold text-zinc-800">
            <Sparkles className="h-3 w-3 text-indigo-600" /> Design Token Ready
          </span>
          <h3 className="mt-4 text-lg font-semibold text-zinc-950">Gradient Border Surface</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">
            Built with pure CSS background wrappers and crisp optical radius matching.
          </p>
          <button
            type="button"
            className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-950 hover:underline"
          >
            Inspect specification <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    );
  }

  if (variant === "metric") {
    return (
      <div className={cn("w-full max-w-xs rounded-2xl border border-zinc-200 bg-white p-5 shadow-xs", className)}>
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-zinc-500">Conversion Lift</span>
          <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
            +24.8%
          </span>
        </div>
        <p className="mt-2 font-mono text-3xl font-semibold text-zinc-950">$84,920</p>
        <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-zinc-100">
          <div style={{ width: "74%", backgroundColor: accentColor }} className="h-full rounded-full" />
        </div>
        <p className="mt-2 text-xs text-zinc-500">74% of monthly revenue target reached</p>
      </div>
    );
  }

  if (variant === "experience" || variant === "profile-rounded") {
    return (
      <div className={cn("w-full max-w-sm rounded-3xl border border-zinc-200 bg-white p-6 shadow-xs transition-shadow hover:shadow-md", className)}>
        <div className="flex items-center gap-3.5">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-zinc-900 font-semibold text-white">
            SL
          </div>
          <div>
            <h3 className="text-sm font-semibold text-zinc-950">Sofia Lindqvist</h3>
            <p className="text-xs text-zinc-500">Staff Systems Architect · Stockholm</p>
          </div>
        </div>
        <p className="mt-4 text-xs leading-relaxed text-zinc-600">
          Leading component accessibility audits, motion choreography, and cross-framework token pipelines.
        </p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {["TypeScript", "ARIA", "Tailwind v4"].map((t) => (
            <span key={t} className="rounded-md bg-zinc-100 px-2 py-0.5 font-mono text-[11px] text-zinc-700">
              {t}
            </span>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={cn("w-full max-w-xs overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-xs transition-all hover:-translate-y-0.5 hover:shadow-md", className)}>
      <div className="relative flex h-40 items-center justify-center bg-gradient-to-br from-zinc-100 to-zinc-200">
        <div className="h-20 w-20 rounded-2xl bg-zinc-900 shadow-lg" aria-hidden="true" />
        <button
          type="button"
          onClick={() => setLiked((v) => !v)}
          aria-label={liked ? "Remove from wishlist" : "Add to wishlist"}
          aria-pressed={liked}
          className="absolute right-3 top-3 rounded-full bg-white/90 p-2 text-zinc-700 shadow-xs transition-colors hover:bg-white"
        >
          <Heart className={cn("h-4 w-4", liked && "fill-rose-500 text-rose-500")} />
        </button>
      </div>
      <div className="space-y-2.5 p-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="text-sm font-semibold text-zinc-950">Monolith Studio Monitor</h3>
            <p className="text-xs text-zinc-500">Matte Anodized Aluminum</p>
          </div>
          <span className="font-mono text-sm font-semibold text-zinc-950">$249</span>
        </div>
        <div className="flex items-center justify-between pt-1">
          <span className="inline-flex items-center gap-1 text-xs text-amber-600">
            <Star className="h-3.5 w-3.5 fill-amber-400" /> 4.9
          </span>
          <button
            type="button"
            onClick={() => setAdded((v) => !v)}
            style={added ? { backgroundColor: "#059669" } : { backgroundColor: accentColor }}
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-white transition-colors"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            {added ? "In Bag" : "Add to Bag"}
          </button>
        </div>
      </div>
    </div>
  );
}
