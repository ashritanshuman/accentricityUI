"use client";

import React from "react";
import { cn } from "@/lib/utils";

const SHORTCUTS = [
  { label: "Open command search", keys: ["⌘", "K"] },
  { label: "Toggle dark preview", keys: ["⇧", "D"] },
  { label: "Copy component source", keys: ["⌘", "C"] },
  { label: "Reset playground state", keys: ["R"] },
];

export function KeyboardShortcutsCard({ className }: { className?: string }) {
  return (
    <div className={cn("w-full max-w-sm rounded-2xl border border-zinc-200 bg-white p-5 shadow-xs", className)}>
      <div className="flex items-center justify-between border-b border-zinc-100 pb-3">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Shortcuts</h3>
        <kbd className="rounded border border-zinc-200 bg-zinc-50 px-1.5 py-0.5 font-mono text-[10px] text-zinc-500">⌘K</kbd>
      </div>
      <ul className="mt-3 space-y-2.5 text-xs">
        {SHORTCUTS.map((s) => (
          <li key={s.label} className="flex items-center justify-between">
            <span className="text-zinc-700">{s.label}</span>
            <span className="flex gap-1">
              {s.keys.map((k) => (
                <kbd key={k} className="rounded border border-zinc-200 bg-zinc-50 px-1.5 py-0.5 font-mono text-[11px] font-medium text-zinc-800">
                  {k}
                </kbd>
              ))}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
