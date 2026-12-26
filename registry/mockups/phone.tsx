"use client";

import React from "react";
import { cn } from "@/lib/utils";

export type PhoneVariant = "titanium" | "purple" | "orange" | "white" | "cherry";

export interface PhoneMockupCardProps {
  variant?: PhoneVariant;
  showDynamicIsland?: boolean;
  visibleRatio?: number;
  children?: React.ReactNode;
  className?: string;
}

const FRAME_FINISH: Record<PhoneVariant, string> = {
  titanium: "bg-gradient-to-b from-zinc-400 via-zinc-600 to-zinc-500",
  purple: "bg-gradient-to-b from-violet-400 via-purple-700 to-indigo-800",
  orange: "bg-gradient-to-b from-amber-400 via-orange-600 to-orange-800",
  white: "bg-gradient-to-b from-zinc-100 via-zinc-200 to-zinc-300",
  cherry: "bg-gradient-to-b from-rose-500 via-red-700 to-rose-900",
};

export function PhoneMockupCard({
  variant = "titanium",
  showDynamicIsland = true,
  visibleRatio = 1,
  children,
  className,
}: PhoneMockupCardProps) {
  return (
    <div
      style={{ maxHeight: visibleRatio < 1 ? `${Math.round(520 * visibleRatio)}px` : undefined }}
      className={cn("overflow-hidden select-none", className)}
    >
      <div
        className={cn(
          "relative mx-auto w-[270px] rounded-[46px] p-[4px] shadow-[0_20px_50px_rgba(0,0,0,0.22)]",
          FRAME_FINISH[variant],
        )}
      >
        <div className="relative overflow-hidden rounded-[42px] bg-zinc-950 p-[9px]">
          <div className="relative h-[500px] w-full overflow-hidden rounded-[34px] bg-white text-zinc-950">
            {showDynamicIsland && (
              <div
                aria-hidden="true"
                className="absolute left-1/2 top-2.5 z-20 flex h-6 w-24 -translate-x-1/2 items-center justify-end rounded-full bg-zinc-950 px-2"
              >
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-800 ring-1 ring-zinc-700" />
              </div>
            )}
            <div className="h-full w-full overflow-y-auto pt-10">
              {children ?? (
                <div className="flex h-full flex-col justify-between p-5">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-teal-700">
                      Open UI Mobile
                    </p>
                    <h4 className="mt-1 text-xl font-semibold tracking-tight">
                      Crafted Frame
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-zinc-500">
                      Drop any screen, prototype, or live React component directly inside this slot.
                    </p>
                  </div>
                  <div className="space-y-2 rounded-2xl border border-zinc-200 bg-zinc-50 p-3.5 text-xs">
                    <div className="flex justify-between font-medium">
                      <span>Finish</span>
                      <span className="capitalize text-teal-700">{variant}</span>
                    </div>
                    <div className="flex justify-between text-zinc-500">
                      <span>Island</span>
                      <span>{showDynamicIsland ? "Visible" : "Hidden"}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
