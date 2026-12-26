"use client";

import React, { useState } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const INITIAL = [
  { id: "1", text: "Export color tokens", done: true },
  { id: "2", text: "Review mobile navigation", done: false },
  { id: "3", text: "Run accessibility checks", done: false },
];

export function NotepadCard({ className }: { className?: string }) {
  const [items, setItems] = useState(INITIAL);

  return (
    <div className={cn("relative w-64 rounded-2xl border border-amber-200 bg-amber-50/70 p-5 shadow-xs", className)}>
      <span aria-hidden="true" className="absolute right-5 top-0 h-5 w-3 rounded-b bg-rose-500" />
      <p className="font-serif-editorial italic text-base text-stone-800">
        &ldquo;Simplicity is about subtracting the obvious.&rdquo;
      </p>
      <p className="mt-1 font-mono text-[10px] text-stone-500">— John Maeda</p>
      <ul className="mt-4 space-y-2 border-t border-amber-200/70 pt-3">
        {items.map((it) => (
          <li key={it.id}>
            <button
              type="button"
              onClick={() => setItems((prev) => prev.map((x) => (x.id === it.id ? { ...x, done: !x.done } : x)))}
              className="flex w-full cursor-pointer items-center gap-2 text-left text-xs"
            >
              <span className={cn("flex h-4 w-4 items-center justify-center rounded border", it.done ? "border-stone-900 bg-stone-900 text-white" : "border-stone-400 bg-white")}>
                {it.done && <Check className="h-3 w-3" />}
              </span>
              <span className={it.done ? "line-through text-stone-400" : "text-stone-800"}>{it.text}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
