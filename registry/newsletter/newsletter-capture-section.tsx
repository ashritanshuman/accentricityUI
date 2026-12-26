"use client";

import React, { useState } from "react";
import { CheckCircle2, Mail } from "lucide-react";
import { cn } from "@/lib/utils";

export interface NewsletterCaptureSectionProps {
  variant?: "dark-card" | "inline-bar" | "popup-offer";
  className?: string;
}

export function NewsletterCaptureSection({
  variant = "dark-card",
  className,
}: NewsletterCaptureSectionProps) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const dark = variant === "dark-card";

  return (
    <section
      aria-label="Newsletter signup"
      className={cn(
        "w-full rounded-3xl border p-6 sm:p-8",
        dark ? "border-white/10 bg-zinc-950 text-white" : "border-zinc-200 bg-white text-zinc-950",
        className,
      )}
    >
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-teal-500">
            <Mail className="h-3.5 w-3.5" />
            <span>Changelog Dispatch</span>
          </div>
          <h3 className="text-xl font-semibold">Get new accessible blocks weekly</h3>
          <p className={cn("text-xs", dark ? "text-zinc-400" : "text-zinc-600")}>
            Zero noise. Unsubscribe anytime in one click.
          </p>
        </div>

        {subscribed ? (
          <div className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-xs font-medium text-emerald-500">
            <CheckCircle2 className="h-4 w-4" /> Subscribed {email}
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (email.trim()) setSubscribed(true);
            }}
            className="flex w-full max-w-sm flex-col gap-2 sm:flex-row"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@domain.com"
              aria-label="Newsletter email address"
              className={cn(
                "h-10 flex-1 rounded-xl border px-3 text-xs focus:outline-none",
                dark
                  ? "border-white/15 bg-white/10 text-white placeholder:text-zinc-400"
                  : "border-zinc-200 bg-zinc-50 text-zinc-900",
              )}
            />
            <button
              type="submit"
              className={cn(
                "h-10 rounded-xl px-4 text-xs font-semibold transition-colors",
                dark ? "bg-white text-zinc-950 hover:bg-zinc-200" : "bg-zinc-950 text-white hover:bg-zinc-800",
              )}
            >
              Subscribe
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
