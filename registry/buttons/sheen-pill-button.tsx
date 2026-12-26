"use client";

import React, { forwardRef, type ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

export interface SheenPillButtonProps extends ComponentPropsWithoutRef<"button"> {
  label?: string;
  accentColor?: string;
  radius?: "none" | "sm" | "md" | "lg" | "full";
}

const RADIUS_MAP = {
  none: "rounded-none",
  sm: "rounded-md",
  md: "rounded-xl",
  lg: "rounded-2xl",
  full: "rounded-full",
};

export const SheenPillButton = forwardRef<HTMLButtonElement, SheenPillButtonProps>(
  ({ children, label = "Explore Specs", accentColor, radius = "full", className, style, ...props }, ref) => {
    return (
      <button
        ref={ref}
        type="button"
        style={accentColor ? { borderColor: accentColor, color: accentColor, ...style } : style}
        className={cn(
          "group relative inline-flex h-11 cursor-pointer items-center justify-center overflow-hidden border border-zinc-300/80 bg-gradient-to-b from-white via-zinc-50 to-zinc-100 px-6 text-sm font-medium text-zinc-900 select-none",
          "shadow-[0_2px_8px_rgba(0,0,0,0.06),inset_0_1px_0_rgba(255,255,255,0.95)]",
          "transition-all duration-200 hover:border-zinc-400 hover:shadow-[0_4px_14px_rgba(0,0,0,0.1)] active:scale-[0.98] motion-reduce:transition-none",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900",
          "disabled:cursor-not-allowed disabled:opacity-50",
          RADIUS_MAP[radius],
          className,
        )}
        {...props}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 top-0.5 h-1/2 rounded-full bg-gradient-to-b from-white/90 to-transparent"
        />
        <span className="relative z-10">{children ?? label}</span>
      </button>
    );
  },
);
SheenPillButton.displayName = "SheenPillButton";
