"use client";

import React, { useEffect, useRef, useState } from "react";
import { Check, Download, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

type DownloadPhase = "idle" | "downloading" | "done";

export interface DownloadButtonProps {
  label?: string;
  downloadingLabel?: string;
  doneLabel?: string;
  durationMs?: number;
  resetMs?: number;
  accentColor?: string;
  disabled?: boolean;
  radius?: "none" | "sm" | "md" | "lg" | "full";
  className?: string;
}

const RADIUS_MAP = {
  none: "rounded-none",
  sm: "rounded-md",
  md: "rounded-xl",
  lg: "rounded-2xl",
  full: "rounded-full",
};

export function DownloadButton({
  label = "Download",
  downloadingLabel = "Downloading...",
  doneLabel = "Downloaded",
  durationMs = 1300,
  resetMs = 1600,
  accentColor,
  disabled = false,
  radius = "md",
  className,
}: DownloadButtonProps) {
  const [phase, setPhase] = useState<DownloadPhase>("idle");
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    const activeTimers = timers.current;
    return () => {
      activeTimers.forEach((t) => clearTimeout(t));
    };
  }, []);

  const handleClick = () => {
    if (phase !== "idle" || disabled) return;
    setPhase("downloading");
    timers.current.push(
      setTimeout(() => setPhase("done"), durationMs),
      setTimeout(() => setPhase("idle"), durationMs + resetMs),
    );
  };

  return (
    <button
      type="button"
      data-phase={phase}
      disabled={disabled || phase !== "idle"}
      aria-busy={phase === "downloading" || undefined}
      onClick={handleClick}
      style={phase === "idle" && accentColor ? { backgroundColor: accentColor } : undefined}
      className={cn(
        "inline-flex h-11 min-w-40 items-center justify-center gap-2 px-5 text-sm font-semibold select-none",
        "transition-all duration-200 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900",
        phase === "idle" &&
          "cursor-pointer bg-zinc-900 text-white shadow-[0_4px_0_#27272a,0_6px_12px_rgba(0,0,0,0.16)] hover:bg-zinc-800 active:translate-y-0.5",
        phase === "downloading" &&
          "cursor-default bg-zinc-800 text-zinc-200 shadow-[inset_0_2px_6px_rgba(0,0,0,0.5)]",
        phase === "done" &&
          "cursor-default bg-emerald-600 text-white shadow-[0_4px_12px_rgba(5,150,105,0.28)]",
        disabled && "cursor-not-allowed opacity-50",
        RADIUS_MAP[radius],
        className,
      )}
    >
      {phase === "idle" && <Download className="h-4 w-4" />}
      {phase === "downloading" && <Loader2 className="h-4 w-4 animate-spin motion-reduce:animate-none" />}
      {phase === "done" && <Check className="h-4 w-4" />}
      <span>
        {phase === "idle" ? label : phase === "downloading" ? downloadingLabel : doneLabel}
      </span>
    </button>
  );
}
