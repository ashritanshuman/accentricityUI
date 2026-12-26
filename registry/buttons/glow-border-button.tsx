"use client";

import React, { useState } from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export interface GlowBorderButtonProps {
  variant?: "glow" | "colorful-border" | "dual-border" | "rolling-text" | "glass-border";
  label?: string;
  accentColor?: string;
  className?: string;
}

export function GlowBorderButton({
  variant = "colorful-border",
  label = "Launch Workspace",
  accentColor = "#0f766e",
  className,
}: GlowBorderButtonProps) {
  const [clicks, setClicks] = useState(0);

  if (variant === "rolling-text") {
    return (
      <button
        type="button"
        onClick={() => setClicks((c) => c + 1)}
        style={{ backgroundColor: accentColor }}
        className={cn(
          "group relative inline-flex h-11 items-center overflow-hidden rounded-full px-6 text-xs font-semibold text-white shadow-sm",
          className,
        )}
      >
        <span className="inline-flex items-center gap-2 transition-transform duration-300 group-hover:-translate-y-8">
          <span>{label}</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </span>
        <span
          aria-hidden="true"
          className="absolute inset-0 flex translate-y-8 items-center justify-center gap-2 transition-transform duration-300 group-hover:translate-y-0"
        >
          <span>{clicks > 0 ? `Triggered (${clicks})` : "Let's Go"}</span>
          <Sparkles className="h-3.5 w-3.5" />
        </span>
      </button>
    );
  }

  return (
    <div
      className={cn(
        "relative inline-flex rounded-full p-[1.5px] transition-shadow",
        variant === "colorful-border" && "bg-gradient-to-r from-indigo-500 via-teal-400 to-amber-400",
        variant === "dual-border" && "border border-zinc-300 bg-zinc-100 p-1",
        variant === "glow" && "bg-teal-500/30 shadow-[0_0_24px_rgba(20,184,166,0.35)]",
        variant === "glass-border" && "bg-white/40 backdrop-blur-md ring-1 ring-zinc-200",
        className,
      )}
    >
      <button
        type="button"
        onClick={() => setClicks((c) => c + 1)}
        className={cn(
          "inline-flex h-10 items-center gap-2 rounded-full px-5 text-xs font-semibold transition-colors",
          variant === "glass-border"
            ? "bg-zinc-900/90 text-white hover:bg-zinc-950"
            : "bg-zinc-950 text-white hover:bg-zinc-900",
        )}
      >
        <Sparkles className="h-3.5 w-3.5 text-teal-300" />
        <span>{clicks > 0 ? `${label} (${clicks})` : label}</span>
      </button>
    </div>
  );
}
