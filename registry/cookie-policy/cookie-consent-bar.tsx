"use client";

import React, { useState } from "react";
import { Cookie, RotateCcw, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

export interface CookieConsentBarProps {
  variant?: "popup" | "basic-alert" | "preferences-panel" | "privacy-notice";
  className?: string;
}

export function CookieConsentBar({
  variant = "popup",
  className,
}: CookieConsentBarProps) {
  const [savedChoice, setSavedChoice] = useState<string | null>(null);
  const [analytics, setAnalytics] = useState(true);
  const [marketing, setMarketing] = useState(false);

  if (savedChoice) {
    return (
      <div className="inline-flex items-center gap-3 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-xs text-zinc-700 shadow-xs">
        <ShieldCheck className="h-4 w-4 text-emerald-600" />
        <span>Consent saved: <strong>{savedChoice}</strong></span>
        <button
          type="button"
          onClick={() => setSavedChoice(null)}
          className="inline-flex items-center gap-1 rounded-md bg-zinc-100 px-2 py-1 font-medium text-zinc-800 hover:bg-zinc-200"
        >
          <RotateCcw className="h-3 w-3" /> Change
        </button>
      </div>
    );
  }

  return (
    <section
      aria-label="Cookie preferences"
      className={cn(
        "w-full max-w-lg rounded-2xl border border-zinc-200 bg-white p-5 shadow-lg",
        variant === "privacy-notice" && "border-zinc-800 bg-zinc-950 text-zinc-100",
        className,
      )}
    >
      <div className="flex items-start gap-3">
        <span
          className={cn(
            "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl",
            variant === "privacy-notice" ? "bg-zinc-800 text-amber-300" : "bg-amber-50 text-amber-700",
          )}
        >
          <Cookie className="h-4 w-4" />
        </span>
        <div className="space-y-1">
          <h3 className="text-sm font-semibold">Your Privacy &amp; Cookie Settings</h3>
          <p className={cn("text-xs leading-relaxed", variant === "privacy-notice" ? "text-zinc-400" : "text-zinc-600")}>
            We only store strictly necessary session tokens unless you opt in to anonymous usage diagnostics.
          </p>
        </div>
      </div>

      {variant === "preferences-panel" && (
        <div className="mt-4 space-y-2 rounded-xl border border-zinc-200 bg-zinc-50 p-3 text-xs text-zinc-800">
          <label className="flex items-center justify-between">
            <span>Essential security cookies</span>
            <span className="font-mono text-[11px] text-emerald-700">Always on</span>
          </label>
          <label className="flex cursor-pointer items-center justify-between">
            <span>Product analytics</span>
            <input
              type="checkbox"
              checked={analytics}
              onChange={(e) => setAnalytics(e.target.checked)}
              className="h-4 w-4 rounded border-zinc-300"
            />
          </label>
          <label className="flex cursor-pointer items-center justify-between">
            <span>Release updates &amp; campaigns</span>
            <input
              type="checkbox"
              checked={marketing}
              onChange={(e) => setMarketing(e.target.checked)}
              className="h-4 w-4 rounded border-zinc-300"
            />
          </label>
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => setSavedChoice("Essential Only")}
          className={cn(
            "rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors",
            variant === "privacy-notice"
              ? "border-zinc-700 text-zinc-300 hover:bg-zinc-800"
              : "border-zinc-200 text-zinc-700 hover:bg-zinc-100",
          )}
        >
          Decline Optional
        </button>
        <button
          type="button"
          onClick={() =>
            setSavedChoice(
              variant === "preferences-panel"
                ? `Custom (Analytics: ${analytics ? "On" : "Off"}, Marketing: ${marketing ? "On" : "Off"})`
                : "Accept All",
            )
          }
          className={cn(
            "rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors",
            variant === "privacy-notice"
              ? "bg-white text-zinc-950 hover:bg-zinc-200"
              : "bg-zinc-950 text-white hover:bg-zinc-800",
          )}
        >
          {variant === "preferences-panel" ? "Save Preferences" : "Accept All"}
        </button>
      </div>
    </section>
  );
}
