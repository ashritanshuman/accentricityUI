"use client";

import React, { useState } from "react";
import { Check, Copy, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export interface AppPromoCardProps {
  variant?: "split-card" | "checkout-popup" | "gradient-banner";
  className?: string;
}

export function AppPromoCard({
  variant = "split-card",
  className,
}: AppPromoCardProps) {
  const [copied, setCopied] = useState(false);

  const copyCode = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section
      aria-label="Promotional offer"
      className={cn(
        "w-full max-w-2xl overflow-hidden rounded-2xl border p-6 shadow-sm",
        variant === "gradient-banner"
          ? "border-indigo-500/20 bg-gradient-to-br from-zinc-950 via-indigo-950 to-zinc-900 text-white"
          : "border-zinc-200 bg-white text-zinc-950",
        className,
      )}
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-2">
          <span
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide",
              variant === "gradient-banner"
                ? "bg-white/10 text-indigo-200"
                : "bg-amber-50 text-amber-800 border border-amber-200",
            )}
          >
            <Sparkles className="h-3 w-3" /> Seasonal Edition
          </span>
          <h3 className="text-xl font-semibold tracking-tight">
            {variant === "checkout-popup"
              ? "Save 25% on Complete UI Packs"
              : "Ship Accessible Interfaces Twice as Fast"}
          </h3>
          <p className={cn("max-w-md text-xs leading-relaxed", variant === "gradient-banner" ? "text-zinc-300" : "text-zinc-600")}>
            Apply this voucher code at checkout or explore all MIT-licensed templates without lock-in.
          </p>
        </div>

        <div className="flex shrink-0 flex-col items-start gap-2 sm:items-end">
          <button
            type="button"
            onClick={copyCode}
            className={cn(
              "inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 font-mono text-xs font-semibold transition-colors",
              variant === "gradient-banner"
                ? "border-white/20 bg-white/10 text-white hover:bg-white/20"
                : "border-dashed border-zinc-300 bg-zinc-50 text-zinc-900 hover:bg-zinc-100",
            )}
          >
            <span>OPENUI25</span>
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5 opacity-70" />}
          </button>
          <span className={cn("text-[11px]", variant === "gradient-banner" ? "text-zinc-400" : "text-zinc-500")}>
            {copied ? "Voucher copied!" : "Click code to copy"}
          </span>
        </div>
      </div>
    </section>
  );
}
