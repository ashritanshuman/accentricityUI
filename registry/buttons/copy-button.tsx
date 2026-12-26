"use client";

import React, { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

export interface CopyButtonProps {
  value?: string;
  label?: string;
  copiedLabel?: string;
  resetMs?: number;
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

export function CopyButton({
  value = "npm install open-ui-library",
  label,
  copiedLabel = "Copied",
  resetMs = 1800,
  disabled = false,
  radius = "md",
  className,
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  const handleCopy = async () => {
    if (disabled) return;
    try {
      await navigator.clipboard?.writeText(value);
    } catch {
      // Clipboard may be restricted in headless contexts
    }
    setCopied(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), resetMs);
  };

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={handleCopy}
      aria-label={copied ? copiedLabel : `Copy ${label ?? value}`}
      className={cn(
        "inline-flex h-10 cursor-pointer items-center gap-2.5 border px-3.5 font-mono text-xs transition-all duration-200 select-none motion-reduce:transition-none",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900",
        "disabled:cursor-not-allowed disabled:opacity-50",
        copied
          ? "border-emerald-200 bg-emerald-50 text-emerald-700"
          : "border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300 hover:bg-zinc-50",
        RADIUS_MAP[radius],
        className,
      )}
    >
      <span className="truncate max-w-[220px]">{copied ? copiedLabel : label ?? value}</span>
      {copied ? (
        <Check className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
      ) : (
        <Copy className="h-3.5 w-3.5 shrink-0 text-zinc-400" />
      )}
    </button>
  );
}
