"use client";

import React from "react";
import { cn } from "@/lib/utils";

export function TransformBoxFrame({
  lineColor = "#18181b",
  handleColor = "#18181b",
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
      className={cn("relative inline-block border p-5", className)}
    >
      {[
        "-left-1.5 -top-1.5",
        "-right-1.5 -top-1.5",
        "-bottom-1.5 -left-1.5",
        "-bottom-1.5 -right-1.5",
      ].map((pos) => (
        <span
          key={pos}
          aria-hidden="true"
          style={{ borderColor: handleColor }}
          className={cn("absolute h-2.5 w-2.5 border-2 bg-white", pos)}
        />
      ))}
      {children ?? (
        <span className="font-serif-editorial text-2xl text-zinc-950">Selected Layer</span>
      )}
    </div>
  );
}
