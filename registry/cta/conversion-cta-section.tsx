"use client";

import React, { useState } from "react";
import { ArrowRight, Github, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ConversionCtaSectionProps {
  variant?: "gradient-centered" | "github-star" | "dark-glow" | "email-capture";
  accentColor?: string;
  className?: string;
}

export function ConversionCtaSection({
  variant = "gradient-centered",
  accentColor = "#0f766e",
  className,
}: ConversionCtaSectionProps) {
  const [starred, setStarred] = useState(false);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const dark = variant === "dark-glow" || variant === "github-star";

  return (
    <section
      aria-label="Call to action"
      className={cn(
        "w-full rounded-3xl border px-6 py-12 text-center sm:px-12",
        dark
          ? "border-white/10 bg-gradient-to-br from-zinc-950 via-zinc-900 to-teal-950 text-white"
          : "border-zinc-200 bg-gradient-to-br from-teal-50/70 via-white to-indigo-50/70 text-zinc-950",
        className,
      )}
    >
      <span
        className={cn(
          "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium",
          dark ? "border-white/15 bg-white/10 text-teal-200" : "border-zinc-200 bg-white text-zinc-700",
        )}
      >
        <Sparkles className="h-3.5 w-3.5" /> Ready in Seconds
      </span>
      <h2 className="mx-auto mt-4 max-w-xl text-2xl font-semibold tracking-tight sm:text-3xl">
        Start shipping accessible, production-grade UI today.
      </h2>
      <p className={cn("mx-auto mt-2.5 max-w-lg text-xs leading-relaxed sm:text-sm", dark ? "text-zinc-300" : "text-zinc-600")}>
        Every block, primitive, and complete website template is MIT licensed with clean TypeScript source.
      </p>

      {variant === "email-capture" ? (
        submitted ? (
          <p className="mt-6 text-xs font-semibold text-emerald-700">Thanks — welcome link sent to {email}</p>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (email.trim()) setSubmitted(true);
            }}
            className="mx-auto mt-6 flex max-w-md flex-col gap-2 sm:flex-row"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="developer@company.com"
              aria-label="Work email"
              className="h-10 flex-1 rounded-xl border border-zinc-200 bg-white px-3.5 text-xs text-zinc-900 focus:outline-none"
            />
            <button
              type="submit"
              style={{ backgroundColor: accentColor }}
              className="h-10 rounded-xl px-5 text-xs font-semibold text-white hover:opacity-90"
            >
              Get Started
            </button>
          </form>
        )
      ) : (
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {variant === "github-star" ? (
            <button
              type="button"
              onClick={() => setStarred((s) => !s)}
              className="inline-flex h-10 items-center gap-2 rounded-xl bg-white px-5 text-xs font-semibold text-zinc-950 hover:bg-zinc-200"
            >
              <Github className="h-4 w-4" />
              {starred ? "Starred (4,201)" : "Star on GitHub (4,200)"}
            </button>
          ) : (
            <button
              type="button"
              style={!dark ? { backgroundColor: accentColor } : undefined}
              className={cn(
                "inline-flex h-10 items-center gap-2 rounded-xl px-5 text-xs font-semibold",
                dark ? "bg-white text-zinc-950 hover:bg-zinc-200" : "text-white hover:opacity-90",
              )}
            >
              Browse Components <ArrowRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      )}
    </section>
  );
}
