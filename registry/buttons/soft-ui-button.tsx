"use client";

import React, { forwardRef, type ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

export interface SoftUiButtonProps extends ComponentPropsWithoutRef<"button"> {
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

export const SoftUiButton = forwardRef<HTMLButtonElement, SoftUiButtonProps>(
  ({ children, label = "Neumorphic", accentColor, radius = "lg", className, style, ...props }, ref) => {
    return (
      <button
        ref={ref}
        type="button"
        style={accentColor ? { color: accentColor, ...style } : style}
        className={cn(
          "inline-flex h-11 cursor-pointer items-center justify-center gap-2 bg-[#f0f1f4] px-6 text-sm font-medium text-zinc-800 select-none",
          "shadow-[6px_6px_12px_#d4d6dc,-6px_-6px_12px_#ffffff] transition-all duration-150 motion-reduce:transition-none",
          "hover:text-zinc-950 active:shadow-[inset_4px_4px_8px_#d4d6dc,inset_-4px_-4px_8px_#ffffff]",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900",
          "disabled:cursor-not-allowed disabled:opacity-50",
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
SoftUiButton.displayName = "SoftUiButton";
