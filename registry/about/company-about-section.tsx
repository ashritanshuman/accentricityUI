"use client";

import React, { useState } from "react";
import { Play, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export interface CompanyAboutSectionProps {
  variant?: "mission-stats" | "grid-border" | "story-video";
  className?: string;
}

export function CompanyAboutSection({
  variant = "mission-stats",
  className,
}: CompanyAboutSectionProps) {
  const [playingStory, setPlayingStory] = useState(false);

  return (
    <section
      aria-label="About our studio"
      className={cn(
        "w-full rounded-3xl border border-zinc-200 bg-white p-6 sm:p-10",
        className,
      )}
    >
      <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
        <div className="space-y-4">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-700">
            <Sparkles className="h-3.5 w-3.5 text-teal-600" /> Our Mission
          </span>
          <h2 className="text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl">
            Designing open-source developer tools with lasting clarity.
          </h2>
          <p className="text-sm leading-relaxed text-zinc-600">
            We build transparent UI primitives, section blueprints, and complete websites so product teams never trade accessibility or code ownership for speed.
          </p>

          {variant === "story-video" && (
            <button
              type="button"
              onClick={() => setPlayingStory((p) => !p)}
              className="inline-flex items-center gap-2 rounded-xl bg-zinc-950 px-4 py-2.5 text-xs font-semibold text-white hover:bg-zinc-800"
            >
              <Play className="h-3.5 w-3.5" />
              {playingStory ? "Pause Engineering Story (01:42)" : "Play Engineering Story"}
            </button>
          )}
        </div>

        <div
          className={cn(
            "grid grid-cols-2 gap-3",
            variant === "grid-border" && "rounded-2xl border border-zinc-200 bg-zinc-200 p-[1px] gap-[1px]",
          )}
        >
          {[
            { num: "240+", label: "Open UI Components" },
            { num: "42", label: "Website Templates" },
            { num: "100%", label: "MIT Licensed Code" },
            { num: "0ms", label: "Lock-in Overhead" },
          ].map((stat) => (
            <div
              key={stat.label}
              className={cn(
                "p-5",
                variant === "grid-border" ? "bg-white" : "rounded-2xl border border-zinc-200 bg-zinc-50/70",
              )}
            >
              <p className="font-mono text-2xl font-semibold text-zinc-950">{stat.num}</p>
              <p className="mt-1 text-xs text-zinc-500">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
