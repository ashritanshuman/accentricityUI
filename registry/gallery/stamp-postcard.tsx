"use client";

import React from "react";
import { cn } from "@/lib/utils";

export function StampPostcard({
  message = "Wishing you crisp pixels and calm deployments from Kyoto.",
  address = "Posted from Kyoto, JP",
  className,
}: {
  message?: string;
  address?: string;
  className?: string;
}) {
  return (
    <div className={cn("flex w-full max-w-md overflow-hidden rounded-2xl border border-stone-300 bg-[#fcfaf5] shadow-sm", className)}>
      <div className="w-1/2 bg-gradient-to-br from-rose-200 via-amber-100 to-teal-200 p-4 flex items-end">
        <span className="rounded bg-white/80 px-2 py-0.5 font-mono text-[10px] text-stone-800">AIRMAIL</span>
      </div>
      <div className="flex w-1/2 flex-col justify-between p-4">
        <div className="flex justify-end">
          <div className="flex h-10 w-8 items-center justify-center border-2 border-dashed border-rose-400 bg-rose-50 font-mono text-[9px] font-bold text-rose-700">
            50¢
          </div>
        </div>
        <p className="font-serif-editorial text-base leading-snug text-stone-900">{message}</p>
        <p className="font-mono text-[10px] text-stone-500">{address}</p>
      </div>
    </div>
  );
}
