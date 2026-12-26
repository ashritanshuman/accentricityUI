"use client";

import React, { useState } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const PLANS = [
  { name: "Starter", monthly: 0, yearly: 0, features: ["MIT components", "Community support"] },
  { name: "Pro", monthly: 19, yearly: 15, features: ["All Figma kits", "Priority templates", "Team presets"], highlighted: true },
  { name: "Scale", monthly: 49, yearly: 39, features: ["Unlimited seats", "Custom tokens", "Audit exports"] },
];

export function TogglePricingCards({ className }: { className?: string }) {
  const [yearly, setYearly] = useState(true);

  return (
    <div className={cn("w-full max-w-3xl space-y-6", className)}>
      <div className="flex items-center justify-center gap-3 text-xs font-medium">
        <span className={!yearly ? "text-zinc-950" : "text-zinc-400"}>Monthly</span>
        <button
          type="button"
          role="switch"
          aria-checked={yearly}
          aria-label="Toggle annual billing"
          onClick={() => setYearly((y) => !y)}
          className="relative inline-flex h-6 w-11 cursor-pointer items-center rounded-full bg-zinc-900 p-0.5"
        >
          <span className={cn("h-5 w-5 rounded-full bg-white transition-transform", yearly ? "translate-x-5" : "translate-x-0")} />
        </button>
        <span className={yearly ? "text-zinc-950" : "text-zinc-400"}>
          Yearly <span className="rounded bg-emerald-50 px-1.5 py-0.5 text-[10px] text-emerald-700">Save 20%</span>
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {PLANS.map((plan) => (
          <div
            key={plan.name}
            className={cn(
              "flex flex-col justify-between rounded-2xl border p-5",
              plan.highlighted ? "border-zinc-900 bg-zinc-950 text-white shadow-lg" : "border-zinc-200 bg-white text-zinc-950",
            )}
          >
            <div>
              <h3 className="text-sm font-semibold">{plan.name}</h3>
              <p className="mt-3 font-mono text-3xl font-bold">
                ${yearly ? plan.yearly : plan.monthly}
                <span className="text-xs font-normal opacity-60">/mo</span>
              </p>
              <ul className="mt-4 space-y-2 text-xs">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 opacity-90">
                    <Check className="h-3.5 w-3.5 text-teal-500" /> {f}
                  </li>
                ))}
              </ul>
            </div>
            <button
              type="button"
              className={cn(
                "mt-6 h-9 w-full cursor-pointer rounded-xl text-xs font-semibold",
                plan.highlighted ? "bg-white text-zinc-950" : "bg-zinc-900 text-white",
              )}
            >
              Choose {plan.name}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
