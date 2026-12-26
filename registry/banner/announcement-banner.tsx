"use client";

import React, { useEffect, useState } from "react";
import { ArrowRight, RotateCcw, Sparkles, X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface AnnouncementBannerProps {
  variant?: "countdown-sale" | "financing" | "launch-offer" | "explore";
  title?: string;
  accentColor?: string;
  className?: string;
}

export function AnnouncementBanner({
  variant = "countdown-sale",
  title,
  accentColor,
  className,
}: AnnouncementBannerProps) {
  const [dismissed, setDismissed] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(1462);

  useEffect(() => {
    if (variant !== "countdown-sale") return;
    const id = setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 1462));
    }, 1000);
    return () => clearInterval(id);
  }, [variant]);

  if (dismissed) {
    return (
      <button
        type="button"
        onClick={() => setDismissed(false)}
        className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-50"
      >
        <RotateCcw className="h-3.5 w-3.5" /> Restore banner
      </button>
    );
  }

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");

  return (
    <div
      role="region"
      aria-label="Announcement"
      style={accentColor ? { backgroundColor: accentColor } : undefined}
      className={cn(
        "flex w-full flex-wrap items-center justify-between gap-3 rounded-xl px-4 py-2.5 text-xs transition-all",
        variant === "financing"
          ? "border border-zinc-200 bg-white text-zinc-900 shadow-xs"
          : variant === "launch-offer"
            ? "bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 text-white"
            : "bg-zinc-950 text-white",
        className,
      )}
    >
      <div className="flex flex-wrap items-center gap-2.5">
        <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide">
          <Sparkles className="h-3 w-3" /> New
        </span>
        <span className="font-medium">
          {title ||
            (variant === "financing"
              ? "Zero platform lock-in: Export clean MIT components & full templates today."
              : variant === "launch-offer"
                ? "Open UI v2 Launch: 40 component families & 42 complete website templates."
                : "Live Component Expansion: Browse 250+ primitives, sections, and templates.")}
        </span>
        {variant === "countdown-sale" && (
          <span className="rounded-md bg-white/15 px-2 py-0.5 font-mono text-[11px]">
            00H : {mins}M : {secs}S
          </span>
        )}
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          className={cn(
            "inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors",
            variant === "financing"
              ? "bg-zinc-900 text-white hover:bg-zinc-800"
              : "bg-white text-zinc-950 hover:bg-zinc-100",
          )}
        >
          Explore <ArrowRight className="h-3 w-3" />
        </button>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss announcement banner"
          className="rounded-md p-1 opacity-75 hover:opacity-100"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
