"use client";

import React, { forwardRef, type ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

export interface DepthOutlineButtonProps extends ComponentPropsWithoutRef<"button"> {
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

export const DepthOutlineButton = forwardRef<HTMLButtonElement, DepthOutlineButtonProps>(
  ({ children, label = "Secondary Action", accentColor, radius = "md", className, style, ...props }, ref) => {
    return (
      <button
        ref={ref}
        type="button"
        style={accentColor ? { borderColor: accentColor, color: accentColor, ...style } : style}
        className={cn(
          "inline-flex h-10 cursor-pointer items-center justify-center gap-2 border border-zinc-300 bg-white px-5 text-sm font-medium text-zinc-900 select-none",
          "shadow-[0_1px_0_rgba(255,255,255,0.9)_inset,0_2px_0_#e4e4e7,0_4px_10px_rgba(0,0,0,0.05)]",
          "transition-all duration-150 hover:border-zinc-400 hover:bg-zinc-50 active:translate-y-0.5 active:shadow-[0_1px_0_#e4e4e7] motion-reduce:transition-none",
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
DepthOutlineButton.displayName = "DepthOutlineButton";
