"use client";

import React, { forwardRef, type ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

export interface InsetButtonProps extends ComponentPropsWithoutRef<"button"> {
  label?: string;
  variant?: "light" | "dark";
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

export const InsetButton = forwardRef<HTMLButtonElement, InsetButtonProps>(
  ({ children, label = "Inset Action", variant = "light", accentColor, radius = "md", className, style, ...props }, ref) => {
    return (
      <button
        ref={ref}
        type="button"
        style={accentColor ? { borderColor: accentColor, color: accentColor, ...style } : style}
        className={cn(
          "inline-flex h-10 cursor-pointer items-center justify-center gap-2 px-5 text-sm font-medium transition-all duration-150 select-none motion-reduce:transition-none",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900",
          "disabled:cursor-not-allowed disabled:opacity-50",
          variant === "light"
            ? "border border-zinc-200 bg-zinc-100 text-zinc-800 shadow-[inset_0_2px_4px_rgba(0,0,0,0.08),0_1px_0_#ffffff] hover:bg-zinc-200/70 active:shadow-[inset_0_3px_6px_rgba(0,0,0,0.12)]"
            : "border border-zinc-800 bg-zinc-900 text-zinc-100 shadow-[inset_0_2px_6px_rgba(0,0,0,0.6),0_1px_0_rgba(255,255,255,0.06)] hover:bg-zinc-800",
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
InsetButton.displayName = "InsetButton";
