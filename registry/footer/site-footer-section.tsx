"use client";

import React, { useState } from "react";
import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export interface SiteFooterSectionProps {
  variant?: "multi-column-newsletter" | "dark-app-stores" | "minimal-centered";
  className?: string;
}

export function SiteFooterSection({
  variant = "multi-column-newsletter",
  className,
}: SiteFooterSectionProps) {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const dark = variant === "dark-app-stores";

  if (variant === "minimal-centered") {
    return (
      <footer className={cn("w-full rounded-2xl border border-zinc-200 bg-white px-6 py-8 text-center text-xs text-zinc-600", className)}>
        <p className="font-semibold text-zinc-950">Open UI Library</p>
        <div className="mt-3 flex flex-wrap justify-center gap-4">
          {["Components", "Templates", "Playground", "MIT License"].map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} onClick={(e) => e.preventDefault()} className="hover:text-zinc-950">
              {l}
            </a>
          ))}
        </div>
        <p className="mt-4 text-[11px] text-zinc-400">Built cleanly with TypeScript &amp; Tailwind CSS v4.</p>
      </footer>
    );
  }

  return (
    <footer
      className={cn(
        "w-full rounded-3xl border px-6 py-10 sm:px-10",
        dark ? "border-white/10 bg-zinc-950 text-zinc-300" : "border-zinc-200 bg-white text-zinc-600",
        className,
      )}
    >
      <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr_1fr]">
        <div className="space-y-3">
          <div className="flex items-center gap-2 font-semibold text-sm">
            <Sparkles className="h-4 w-4 text-teal-500" />
            <span className={dark ? "text-white" : "text-zinc-950"}>Open UI Library</span>
          </div>
          <p className="max-w-xs text-xs leading-relaxed">
            Production-ready React primitives, marketing section blocks, and complete MIT website templates.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-6 text-xs">
          <div className="space-y-2">
            <p className={cn("font-semibold", dark ? "text-white" : "text-zinc-950")}>Library</p>
            <ul className="space-y-1.5">
              <li>Components</li>
              <li>Templates</li>
              <li>Device Mockups</li>
            </ul>
          </div>
          <div className="space-y-2">
            <p className={cn("font-semibold", dark ? "text-white" : "text-zinc-950")}>Resources</p>
            <ul className="space-y-1.5">
              <li>Accessibility</li>
              <li>Design Tokens</li>
              <li>MIT License</li>
            </ul>
          </div>
        </div>

        <div className="space-y-2.5 text-xs">
          <p className={cn("font-semibold", dark ? "text-white" : "text-zinc-950")}>Stay updated</p>
          {sent ? (
            <p className="text-emerald-500 font-medium">Subscribed {email}</p>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (email.trim()) setSent(true);
              }}
              className="flex gap-2"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@domain.com"
                aria-label="Footer newsletter email"
                className={cn(
                  "h-9 min-w-0 flex-1 rounded-xl border px-3 text-xs focus:outline-none",
                  dark ? "border-white/15 bg-white/10 text-white" : "border-zinc-200 bg-zinc-50 text-zinc-900",
                )}
              />
              <button
                type="submit"
                className={cn(
                  "h-9 rounded-xl px-3.5 text-xs font-semibold",
                  dark ? "bg-white text-zinc-950" : "bg-zinc-950 text-white",
                )}
              >
                Join
              </button>
            </form>
          )}
        </div>
      </div>
    </footer>
  );
}
