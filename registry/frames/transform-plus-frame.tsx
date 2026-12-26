"use client";

import React from "react";
import { cn } from "@/lib/utils";

export function TransformPlusFrame({
  lineColor = "#52525b",
  handleColor = "#0f766e",
  children,
  className,
}: {
  lineColor?: string;
  handleColor?: string;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      style={{ borderColor: lineColor }}
      className={cn("relative inline-block border border-dashed px-6 py-4", className)}
    >
      {[
        "-left-2 -top-2",
        "-right-2 -top-2",
        "-bottom-2 -left-2",
        "-bottom-2 -right-2",
      ].map((pos) => (
        <span
          key={pos}
          aria-hidden="true"
          style={{ color: handleColor }}
          className={cn("absolute bg-white px-0.5 font-mono text-xs font-bold leading-none", pos)}
        >
          +
        </span>
      ))}
      {children ?? (
        <span className="font-mono text-sm font-semibold text-zinc-900">Canvas Frame</span>
      )}
    </div>
  );
}
