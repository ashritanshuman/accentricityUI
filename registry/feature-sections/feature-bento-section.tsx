"use client";

import React, { useState } from "react";
import { Layers, ShieldCheck, Sparkles, Terminal, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

export interface FeatureBentoSectionProps {
  variant?: "bento-grid" | "tabbed-workflow" | "stats-highlight";
  accentColor?: string;
  className?: string;
}

const FEATURES = [
  {
    id: "speed",
    title: "Zero Runtime Overhead",
    desc: "Clean React + Tailwind CSS utilities without heavy styling runtime dependencies.",
    icon: Zap,
    metric: "1.4 kB gzip",
  },
  {
    id: "tokens",
    title: "Composable Design Tokens",
    desc: "Shared surface, spacing, elevation, and accent custom properties across components.",
    icon: Layers,
    metric: "42 Tokens",
  },
  {
    id: "a11y",
    title: "Keyboard & Screen Reader Tested",
    desc: "Semantic landmarks, ARIA roles, Escape handling, and focus-visible rings included.",
    icon: ShieldCheck,
    metric: "WCAG 2.2 AA",
  },
  {
    id: "cli",
    title: "Copy Source Directly",
    desc: "Drop independent TypeScript files into any Next.js or Vite app without package lock-in.",
    icon: Terminal,
    metric: "MIT License",
  },
];

export function FeatureBentoSection({
  variant = "bento-grid",
  accentColor = "#0f766e",
  className,
}: FeatureBentoSectionProps) {
  const [activeId, setActiveId] = useState(FEATURES[0].id);
  const current = FEATURES.find((f) => f.id === activeId) ?? FEATURES[0];

  return (
    <section aria-label="Product features" className={cn("w-full space-y-6 rounded-3xl border border-zinc-200 bg-white p-6 sm:p-10", className)}>
      <div className="max-w-xl space-y-2">
        <span style={{ color: accentColor }} className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider">
          <Sparkles className="h-3.5 w-3.5" /> Architecture Pillars
        </span>
        <h2 className="text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl">
          Everything teams need to ship polished UI consistently.
        </h2>
      </div>

      {variant === "tabbed-workflow" ? (
        <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
          <div className="space-y-2" role="tablist" aria-label="Feature workflow steps">
            {FEATURES.map((f) => {
              const Icon = f.icon;
              const active = activeId === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveId(f.id)}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-xl border p-3 text-left transition-all",
                    active ? "border-zinc-900 bg-zinc-950 text-white" : "border-zinc-200 bg-zinc-50/70 text-zinc-800 hover:bg-zinc-100",
                  )}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="text-xs font-semibold">{f.title}</span>
                </button>
              );
            })}
          </div>
          <div role="tabpanel" className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-zinc-50 p-6">
            <div>
              <span className="rounded-full border border-zinc-200 bg-white px-2.5 py-0.5 font-mono text-[11px] text-zinc-700">
                {current.metric}
              </span>
              <h3 className="mt-4 text-xl font-semibold text-zinc-950">{current.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">{current.desc}</p>
            </div>
            <div className="mt-6 h-24 rounded-xl border border-dashed border-zinc-300 bg-white/80 p-4 font-mono text-xs text-zinc-500">
              {`// Live workflow preview: ${current.id}`}
            </div>
          </div>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f) => {
            const Icon = f.icon;
            return (
              <div
                key={f.id}
                className="group rounded-2xl border border-zinc-200 bg-zinc-50/50 p-5 transition-all hover:-translate-y-0.5 hover:bg-white hover:shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <span
                    style={{ color: accentColor }}
                    className="flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200 bg-white shadow-xs"
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  {variant === "stats-highlight" && (
                    <span className="font-mono text-[11px] font-semibold text-zinc-500">{f.metric}</span>
                  )}
                </div>
                <h3 className="mt-4 text-sm font-semibold text-zinc-950">{f.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">{f.desc}</p>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
