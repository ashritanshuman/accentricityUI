"use client";

import React from "react";
import { cn } from "@/lib/utils";

export interface LaptopMockupCardProps {
  variant?: "gray" | "titanium";
  children?: React.ReactNode;
  className?: string;
}

export function LaptopMockupCard({
  variant = "gray",
  children,
  className,
}: LaptopMockupCardProps) {
  const titanium = variant === "titanium";

  return (
    <div className={cn("mx-auto w-full max-w-[560px] select-none", className)}>
      <div
        className={cn(
          "mx-auto w-[88%] rounded-t-2xl border-2 p-2.5 shadow-lg",
          titanium ? "border-stone-400 bg-zinc-950" : "border-zinc-400 bg-zinc-950",
        )}
      >
        <div className="mx-auto mb-1.5 h-1.5 w-1.5 rounded-full bg-zinc-700" />
        <div className="aspect-[16/10] w-full overflow-hidden rounded-lg bg-white text-zinc-950">
          {children ?? (
            <div className="flex h-full flex-col justify-between bg-gradient-to-br from-zinc-50 to-white p-6">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-zinc-900">Open UI Library</span>
                <span className="rounded-full bg-zinc-900 px-2.5 py-0.5 text-[10px] font-medium text-white">
                  16:10 Display
                </span>
              </div>
              <div>
                <h4 className="text-xl font-semibold tracking-tight">Ship UI faster.</h4>
                <p className="mt-1 text-xs text-zinc-500">
                  Desktop presentation wrapper with metallic lid and recessed hinge notch.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      <div
        className={cn(
          "relative mx-auto h-3.5 w-full rounded-b-xl border-t shadow-md",
          titanium
            ? "border-stone-300 bg-gradient-to-b from-stone-200 to-stone-400"
            : "border-zinc-200 bg-gradient-to-b from-zinc-200 to-zinc-400",
        )}
      >
        <div className="mx-auto h-1.5 w-20 rounded-b-md bg-zinc-500/40" />
      </div>
    </div>
  );
}
