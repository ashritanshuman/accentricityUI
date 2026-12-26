"use client";

import React, { useState } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const INITIAL = [
  { id: "design", label: "Design tokens", done: true },
  { id: "dev", label: "Component build", done: true },
  { id: "qa", label: "Accessibility QA", done: false },
];

export function ProgressRingCard({ className }: { className?: string }) {
  const [stages, setStages] = useState(INITIAL);
  const completed = stages.filter((s) => s.done).length;
  const pct = Math.round((completed / stages.length) * 100);
  const r = 34;
  const circ = 2 * Math.PI * r;

  return (
    <div className={cn("w-64 rounded-2xl border border-zinc-200 bg-white p-5 shadow-xs", className)}>
      <div className="flex items-center gap-4">
        <div className="relative flex h-20 w-20 items-center justify-center">
          <svg viewBox="0 0 84 84" className="h-full w-full -rotate-90">
            <circle cx="42" cy="42" r={r} fill="none" stroke="#e4e4e7" strokeWidth="6" />
            <circle
              cx="42"
              cy="42"
              r={r}
              fill="none"
              stroke="#0f766e"
              strokeWidth="6"
              strokeDasharray={circ}
              strokeDashoffset={circ - (pct / 100) * circ}
              strokeLinecap="round"
            />
          </svg>
          <span className="absolute font-mono text-sm font-semibold text-zinc-950">{pct}%</span>
        </div>
        <div>
          <p className="text-xs font-semibold text-zinc-950">Milestone</p>
          <p className="text-[11px] text-zinc-500">{completed}/{stages.length} complete</p>
        </div>
      </div>

      <ul className="mt-4 space-y-1.5">
        {stages.map((st) => (
          <li key={st.id}>
            <button
              type="button"
              onClick={() => setStages((prev) => prev.map((x) => (x.id === st.id ? { ...x, done: !x.done } : x)))}
              className="flex w-full cursor-pointer items-center gap-2 rounded-lg px-2 py-1.5 text-xs hover:bg-zinc-50"
            >
              <span className={cn("flex h-4 w-4 items-center justify-center rounded border", st.done ? "border-teal-600 bg-teal-600 text-white" : "border-zinc-300")}>
                {st.done && <Check className="h-3 w-3" />}
              </span>
              <span className={st.done ? "text-zinc-900" : "text-zinc-500"}>{st.label}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
