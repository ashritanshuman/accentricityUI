"use client";

import React, { useState } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export interface TieredPricingSectionProps {
  variant?: "three-tier-toggle" | "gradient-dark" | "matrix-compact";
  accentColor?: string;
  className?: string;
}

const PLANS = [
  {
    name: "Starter",
    monthly: 0,
    annual: 0,
    desc: "All core MIT components for personal apps.",
    features: ["240+ UI components", "TSX & JSX copy", "Accessibility tested"],
  },
  {
    name: "Pro Studio",
    monthly: 29,
    annual: 24,
    highlighted: true,
    desc: "Complete multi-page templates & team kits.",
    features: ["42 website templates", "Dark & Light tokens", "Figma variable naming", "Priority issue support"],
  },
  {
    name: "Enterprise",
    monthly: 99,
    annual: 79,
    desc: "Custom design system onboarding & audits.",
    features: ["Unlimited seats", "Dedicated SLA", "WCAG compliance audit", "Custom registry hosting"],
  },
];

export function TieredPricingSection({
  variant = "three-tier-toggle",
  accentColor = "#0f766e",
  className,
}: TieredPricingSectionProps) {
  const [annual, setAnnual] = useState(true);
  const [selectedPlan, setSelectedPlan] = useState<string>("Pro Studio");
  const dark = variant === "gradient-dark";

  return (
    <section
      aria-label="Pricing plans"
      className={cn(
        "w-full space-y-8 rounded-3xl border p-6 sm:p-10",
        dark ? "border-white/10 bg-zinc-950 text-white" : "border-zinc-200 bg-white text-zinc-950",
        className,
      )}
    >
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Simple, transparent tiers</h2>
          <p className={cn("mt-1 text-xs sm:text-sm", dark ? "text-zinc-400" : "text-zinc-600")}>
            Switch billing cadence to compare monthly vs annual rates.
          </p>
        </div>

        <div className={cn("inline-flex items-center gap-1 rounded-full border p-1", dark ? "border-white/15 bg-white/5" : "border-zinc-200 bg-zinc-100")}>
          <button
            type="button"
            onClick={() => setAnnual(false)}
            className={cn(
              "rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors",
              !annual ? "bg-white text-zinc-950 shadow-xs" : dark ? "text-zinc-300" : "text-zinc-600",
            )}
          >
            Monthly
          </button>
          <button
            type="button"
            onClick={() => setAnnual(true)}
            className={cn(
              "rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors",
              annual ? "bg-white text-zinc-950 shadow-xs" : dark ? "text-zinc-300" : "text-zinc-600",
            )}
          >
            Annual (-20%)
          </button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {PLANS.map((plan) => {
          const price = annual ? plan.annual : plan.monthly;
          const isSelected = selectedPlan === plan.name;
          return (
            <div
              key={plan.name}
              className={cn(
                "flex flex-col justify-between rounded-2xl border p-6 transition-all",
                plan.highlighted
                  ? dark
                    ? "border-teal-400 bg-zinc-900 shadow-lg"
                    : "border-zinc-950 bg-zinc-50/70 shadow-md"
                  : dark
                    ? "border-white/10 bg-white/5"
                    : "border-zinc-200 bg-white",
              )}
            >
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-semibold">{plan.name}</h3>
                  {plan.highlighted && (
                    <span style={{ backgroundColor: accentColor }} className="rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase text-white">
                      Popular
                    </span>
                  )}
                </div>
                <p className={cn("mt-1.5 text-xs", dark ? "text-zinc-400" : "text-zinc-600")}>{plan.desc}</p>
                <div className="mt-5 flex items-baseline gap-1">
                  <span className="font-mono text-3xl font-semibold">${price}</span>
                  <span className={cn("text-xs", dark ? "text-zinc-400" : "text-zinc-500")}>/ month</span>
                </div>
                <ul className="mt-5 space-y-2 text-xs">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-2">
                      <Check className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => setSelectedPlan(plan.name)}
                style={plan.highlighted && !dark ? { backgroundColor: accentColor } : undefined}
                className={cn(
                  "mt-6 h-10 w-full rounded-xl text-xs font-semibold transition-colors",
                  plan.highlighted
                    ? dark
                      ? "bg-white text-zinc-950 hover:bg-zinc-200"
                      : "text-white hover:opacity-90"
                    : dark
                      ? "border border-white/15 bg-white/10 text-white hover:bg-white/20"
                      : "border border-zinc-200 bg-white text-zinc-900 hover:bg-zinc-50",
                )}
              >
                {isSelected ? `Selected: ${plan.name}` : `Choose ${plan.name}`}
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
