"use client";

import React, { useState } from "react";
import { ArrowRight, Check, Copy, Play, Sparkles, Star } from "lucide-react";
import { cn } from "@/lib/utils";

export interface MarketingHeroSectionProps {
  variant?: "saas-dashboard" | "dark-orbital-ai" | "grid-gradient" | "copy-command" | "minimal-reviews";
  title?: string;
  accentColor?: string;
  className?: string;
}

export function MarketingHeroSection({
  variant = "saas-dashboard",
  title,
  accentColor = "#0f766e",
  className,
}: MarketingHeroSectionProps) {
  const [copied, setCopied] = useState(false);
  const [prompt, setPrompt] = useState("");
  const [ranPrompt, setRanPrompt] = useState<string | null>(null);
  const dark = variant === "dark-orbital-ai";

  return (
    <section
      aria-label="Marketing hero"
      className={cn(
        "relative w-full overflow-hidden rounded-3xl border px-6 py-14 sm:px-10 sm:py-20",
        dark
          ? "border-white/10 bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.28),#09090b_60%)] text-white"
          : variant === "grid-gradient"
            ? "border-zinc-200 bg-[linear-gradient(to_right,#f4f4f5_1px,transparent_1px),linear-gradient(to_bottom,#f4f4f5_1px,transparent_1px)] bg-[size:32px_32px] bg-white text-zinc-950"
            : "border-zinc-200 bg-gradient-to-b from-zinc-50 via-white to-white text-zinc-950",
        className,
      )}
    >
      <div className="mx-auto max-w-3xl text-center">
        <div
          className={cn(
            "inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium",
            dark ? "border-white/15 bg-white/10 text-indigo-200" : "border-zinc-200 bg-white text-zinc-700 shadow-xs",
          )}
        >
          <Sparkles className="h-3.5 w-3.5" style={{ color: dark ? "#a5b4fc" : accentColor }} />
          <span>Production UI Systems · Open Source &amp; Accessible</span>
        </div>

        <h2 className="mt-6 text-3xl font-semibold tracking-tight sm:text-5xl">
          {title ||
            (dark
              ? "Orchestrate Autonomous UI Workflows at Scale"
              : "Ship Clean Product Interfaces Without Starting From Zero")}
        </h2>

        <p className={cn("mx-auto mt-4 max-w-xl text-sm leading-relaxed sm:text-base", dark ? "text-zinc-300" : "text-zinc-600")}>
          Responsive section blocks, tactile controls, and composable templates crafted with semantic HTML and Tailwind CSS v4.
        </p>

        {variant === "dark-orbital-ai" ? (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (prompt.trim()) setRanPrompt(prompt.trim());
            }}
            className="mx-auto mt-8 flex max-w-xl items-center gap-2 rounded-2xl border border-white/15 bg-white/10 p-2 backdrop-blur-md"
          >
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe a SaaS dashboard or landing page..."
              aria-label="AI workflow prompt"
              className="min-w-0 flex-1 bg-transparent px-3 text-xs text-white placeholder:text-zinc-400 focus:outline-none sm:text-sm"
            />
            <button
              type="submit"
              className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-xl bg-white px-4 text-xs font-semibold text-zinc-950 hover:bg-zinc-200"
            >
              Generate <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </form>
        ) : (
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              style={{ backgroundColor: accentColor }}
              className="inline-flex h-11 items-center gap-2 rounded-xl px-5 text-xs font-semibold text-white shadow-sm hover:opacity-90"
            >
              <span>Start Building</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            {variant === "copy-command" ? (
              <button
                type="button"
                onClick={() => {
                  setCopied(true);
                  setTimeout(() => setCopied(false), 1600);
                }}
                className="inline-flex h-11 items-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 font-mono text-xs text-zinc-800 hover:bg-zinc-50"
              >
                <span>npx create-open-ui@latest</span>
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5 text-zinc-400" />}
              </button>
            ) : (
              <button
                type="button"
                className="inline-flex h-11 items-center gap-2 rounded-xl border border-zinc-200 bg-white px-5 text-xs font-semibold text-zinc-800 hover:bg-zinc-50"
              >
                <Play className="h-3.5 w-3.5" /> Watch Walkthrough
              </button>
            )}
          </div>
        )}

        {ranPrompt && (
          <p className="mt-3 text-xs text-emerald-300">
            Queued blueprint generation for: <strong>{ranPrompt}</strong>
          </p>
        )}

        {variant === "minimal-reviews" && (
          <div className="mt-6 flex items-center justify-center gap-2 text-xs text-zinc-600">
            <div className="flex text-amber-500">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5 fill-current" />
              ))}
            </div>
            <span>4.9/5 rated by 1,800+ frontend engineers</span>
          </div>
        )}

        {variant === "saas-dashboard" && (
          <div className="mt-10 rounded-2xl border border-zinc-200 bg-white p-4 text-left shadow-lg">
            <div className="grid gap-3 sm:grid-cols-3">
              {[
                { label: "Weekly Active Builders", val: "18,420", delta: "+18%" },
                { label: "Copy-to-Prod Speedup", val: "3.4x", delta: "Verified" },
                { label: "Accessibility Score", val: "100%", delta: "WCAG AA" },
              ].map((s) => (
                <div key={s.label} className="rounded-xl border border-zinc-100 bg-zinc-50/70 p-3">
                  <p className="text-[11px] text-zinc-500">{s.label}</p>
                  <div className="mt-1 flex items-baseline justify-between">
                    <span className="font-mono text-lg font-semibold text-zinc-950">{s.val}</span>
                    <span className="text-[11px] font-medium text-emerald-700">{s.delta}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
