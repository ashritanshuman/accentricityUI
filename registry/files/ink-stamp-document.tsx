"use client";

import React from "react";
import { cn } from "@/lib/utils";

export function InkStampDocumentCard({
  docId = "DOC-2026-089",
  title = "MIT Open Source Release Sign-Off",
  stamp = "APPROVED",
  className,
}: {
  docId?: string;
  title?: string;
  stamp?: string;
  className?: string;
}) {
  return (
    <div className={cn("relative w-72 rounded-2xl border border-stone-300 bg-[#fcfaf5] p-5 shadow-xs", className)}>
      <p className="font-mono text-[10px] text-stone-500">{docId}</p>
      <h3 className="mt-1 font-serif-editorial text-xl text-stone-900">{title}</h3>
      <div className="mt-4 space-y-1.5 font-mono text-[11px] text-stone-600">
        <div className="flex justify-between"><span>License</span><span>MIT</span></div>
        <div className="flex justify-between"><span>Division</span><span>Frontend Core</span></div>
      </div>
      <div className="mt-4 flex justify-end">
        <span className="-rotate-6 rounded-md border-2 border-emerald-700 px-3 py-1 font-mono text-xs font-bold tracking-widest text-emerald-700">
          {stamp}
        </span>
      </div>
    </div>
  );
}
