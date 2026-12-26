"use client";

import React, { useState } from "react";
import { Folder } from "lucide-react";
import { cn } from "@/lib/utils";

const FOLDERS = [
  { id: "a", title: "Brand Assets", count: "24 files", accent: "bg-amber-100 border-amber-300" },
  { id: "b", title: "Component Specs", count: "68 files", accent: "bg-sky-100 border-sky-300" },
  { id: "c", title: "Design Tokens", count: "12 files", accent: "bg-emerald-100 border-emerald-300" },
];

export function StackedFolderCard({ className }: { className?: string }) {
  const [frontIdx, setFrontIdx] = useState(2);

  return (
    <div className={cn("relative flex h-44 w-64 items-center justify-center", className)}>
      {FOLDERS.map((f, idx) => {
        const isFront = idx === frontIdx;
        const offset = (idx - frontIdx + 3) % 3;
        return (
          <button
            key={f.id}
            type="button"
            onClick={() => setFrontIdx(idx)}
            style={{
              transform: isFront
                ? "translateY(0px) rotate(0deg)"
                : offset === 1
                  ? "translateY(-10px) rotate(-4deg)"
                  : "translateY(-18px) rotate(4deg)",
              zIndex: isFront ? 30 : 20 - offset,
            }}
            className={cn(
              "absolute flex h-32 w-56 cursor-pointer flex-col justify-between rounded-2xl border-2 p-4 text-left shadow-md transition-transform duration-200 motion-reduce:transition-none",
              f.accent,
            )}
          >
            <Folder className="h-5 w-5 text-zinc-800" />
            <div>
              <p className="text-sm font-semibold text-zinc-950">{f.title}</p>
              <p className="font-mono text-[11px] text-zinc-600">{f.count}</p>
            </div>
          </button>
        );
      })}
    </div>
  );
}
