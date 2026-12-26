"use client";

import React, { forwardRef, type ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

export interface LinenTabButtonProps extends ComponentPropsWithoutRef<"button"> {
  label?: string;
  active?: boolean;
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

export const LinenTabButton = forwardRef<HTMLButtonElement, LinenTabButtonProps>(
  ({ children, label = "Editorial Tab", active = false, accentColor, radius = "md", className, style, ...props }, ref) => {
    return (
      <button
        ref={ref}
        type="button"
        aria-pressed={active}
        style={accentColor ? { borderColor: accentColor, color: accentColor, ...style } : style}
        className={cn(
          "relative inline-flex h-10 cursor-pointer items-center justify-center border border-dashed px-4 text-sm font-medium transition-all duration-150 select-none motion-reduce:transition-none",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900",
          "disabled:cursor-not-allowed disabled:opacity-50",
          active
            ? "border-amber-400/80 bg-[#f6f1e7] text-stone-900 shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_2px_6px_rgba(120,90,40,0.1)]"
            : "border-stone-300 bg-[#fbf8f3] text-stone-700 hover:border-stone-400 hover:bg-[#f6f1e7]",
          RADIUS_MAP[radius],
          className,
        )}
        {...props}
      >
        {children ?? label}
      </button>
    );
  },
);
LinenTabButton.displayName = "LinenTabButton";
