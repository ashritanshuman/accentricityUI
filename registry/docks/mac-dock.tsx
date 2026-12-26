"use client";

import React, { useState } from "react";
import { Camera, Code2, Compass, Folder, Terminal, Wrench } from "lucide-react";
import { cn } from "@/lib/utils";

const ITEMS = [
  { id: "files", label: "Finder", icon: Folder, bg: "bg-sky-500" },
  { id: "browser", label: "Browser", icon: Compass, bg: "bg-blue-500" },
  { id: "editor", label: "Code", icon: Code2, bg: "bg-zinc-900" },
  { id: "term", label: "Terminal", icon: Terminal, bg: "bg-emerald-600" },
  { id: "photos", label: "Studio", icon: Camera, bg: "bg-amber-500" },
  { id: "tools", label: "Prefs", icon: Wrench, bg: "bg-zinc-600" },
];

export function MacDock({ className }: { className?: string }) {
  const [hovered, setHovered] = useState<number | null>(null);
  const [activeId, setActiveId] = useState("editor");

  return (
    <div
      className={cn(
        "inline-flex items-end gap-2.5 rounded-2xl border border-zinc-200/80 bg-zinc-100/80 px-3.5 py-2.5 shadow-lg backdrop-blur-xl",
        className,
      )}
      onMouseLeave={() => setHovered(null)}
    >
      {ITEMS.map((item, idx) => {
        const Icon = item.icon;
        const dist = hovered === null ? 99 : Math.abs(hovered - idx);
        const scaleClass =
          dist === 0 ? "scale-125 -translate-y-2" : dist === 1 ? "scale-110 -translate-y-1" : "scale-100";
        return (
          <button
            key={item.id}
            type="button"
            aria-label={item.label}
            onMouseEnter={() => setHovered(idx)}
            onClick={() => setActiveId(item.id)}
            className="group relative flex cursor-pointer flex-col items-center gap-1"
          >
            {dist === 0 && (
              <span className="absolute -top-9 rounded-md bg-zinc-900 px-2 py-0.5 text-[10px] font-medium text-white shadow">
                {item.label}
              </span>
            )}
            <span
              className={cn(
                "flex h-11 w-11 items-center justify-center rounded-xl text-white shadow-md transition-transform duration-150 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none",
                item.bg,
                scaleClass,
              )}
            >
              <Icon className="h-5 w-5" />
            </span>
            <span
              className={cn(
                "h-1 w-1 rounded-full bg-zinc-700 transition-opacity",
                activeId === item.id ? "opacity-100" : "opacity-0",
              )}
            />
          </button>
        );
      })}
    </div>
  );
}
