"use client";

import React, { useState } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export interface NewsletterFormProps {
  title?: string;
  submitLabel?: string;
  accentColor?: string;
  className?: string;
}

export function NewsletterForm({
  title = "Release notes & new components",
  submitLabel = "Subscribe",
  accentColor,
  className,
}: NewsletterFormProps) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setSubscribed(true);
  };

  return (
    <div className={cn("w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-5", className)}>
      <h3 className="text-sm font-semibold text-zinc-950">{title}</h3>
      <p className="mt-1 text-xs text-zinc-500">Monthly changelog. Zero spam, unsubscribe anytime.</p>

      {subscribed ? (
        <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2.5 text-xs font-medium text-emerald-800">
          <Check className="h-4 w-4 shrink-0" />
          Subscribed {email}.
        </div>
      ) : (
        <form onSubmit={onSubmit} className="mt-4 flex flex-col gap-2 sm:flex-row">
          <input
            type="email"
            aria-label="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="dev@company.com"
            className="h-10 flex-1 rounded-xl border border-zinc-200 px-3 text-sm focus:border-zinc-900 focus:outline-none"
          />
          <button
            type="submit"
            style={accentColor ? { backgroundColor: accentColor } : undefined}
            className="h-10 shrink-0 cursor-pointer rounded-xl bg-zinc-950 px-4 text-xs font-medium text-white hover:bg-zinc-800"
          >
            {submitLabel}
          </button>
        </form>
      )}
      {error && <p role="alert" className="mt-2 text-xs text-red-600">{error}</p>}
    </div>
  );
}
