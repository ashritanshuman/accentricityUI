"use client";

import React from "react";
import { cn } from "@/lib/utils";

export function OpensourceFolderTabCard({
  title = "Open UI Pack",
  version = "v1.4.0",
  componentsCount = 207,
  className,
}: {
  title?: string;
  version?: string;
  componentsCount?: number;
  className?: string;
}) {
  return (
    <div className={cn("w-64 select-none", className)}>
      <div className="ml-3 inline-block rounded-t-xl bg-zinc-950 px-3 py-1 font-mono text-[10px] font-semibold text-teal-400">
        {version}
      </div>
      <div className="overflow-hidden rounded-2xl rounded-tl-none border-2 border-zinc-950 bg-zinc-950 text-white shadow-lg">
        <div className="h-24 bg-[radial-gradient(at_25%_30%,#14b8a6_0%,transparent_55%),radial-gradient(at_80%_75%,#38bdf8_0%,transparent_55%),#18181b] p-4 flex items-end">
          <span className="font-mono text-xs font-semibold text-white">{title}</span>
        </div>
        <div className="grid grid-cols-2 gap-2 p-4 text-xs">
          <div>
            <p className="text-[10px] text-zinc-400">Components</p>
            <p className="font-mono text-base font-semibold">{componentsCount}</p>
          </div>
          <div>
            <p className="text-[10px] text-zinc-400">License</p>
            <p className="font-mono text-base font-semibold text-emerald-400">MIT</p>
          </div>
        </div>
      </div>
    </div>
  );
}
