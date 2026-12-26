"use client";

import React, { forwardRef, type ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

export interface PrismDepthButtonProps extends ComponentPropsWithoutRef<"button"> {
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

export const PrismDepthButton = forwardRef<HTMLButtonElement, PrismDepthButtonProps>(
  ({ children, label = "Deploy Release", accentColor, radius = "md", className, style, ...props }, ref) => {
    return (
      <button
        ref={ref}
        type="button"
        style={accentColor ? { borderColor: accentColor, ...style } : style}
        className={cn(
          "relative inline-flex h-11 cursor-pointer items-center justify-center overflow-hidden border border-cyan-400/40 bg-zinc-950 px-6 text-sm font-semibold text-white select-none",
          "shadow-[0_0_0_1px_rgba(34,211,238,0.15),0_8px_20px_rgba(8,145,178,0.22),inset_0_1px_0_rgba(255,255,255,0.18)]",
          "transition-all duration-200 hover:border-cyan-300/70 hover:bg-zinc-900 active:translate-y-0.5 motion-reduce:transition-none",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-600",
          "disabled:cursor-not-allowed disabled:opacity-50",
          RADIUS_MAP[radius],
          className,
        )}
        {...props}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-3 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/80 to-transparent"
        />
        <span className="relative z-10">{children ?? label}</span>
      </button>
    );
  },
);
PrismDepthButton.displayName = "PrismDepthButton";
