"use client";

import React, { useState } from "react";
import { Check, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ChoiceSelectorGroupProps {
  variant?: "checkbox-list" | "dot-checkbox" | "radio-outlined" | "radio-card";
  className?: string;
}

const OPTIONS = [
  { id: "ts", label: "TypeScript Strict Mode", desc: "Type-safe prop definitions and autocomplete" },
  { id: "a11y", label: "WCAG AA Keyboard Focus", desc: "Full roving focus and screen-reader roles" },
  { id: "motion", label: "Reduced Motion Safe", desc: "Respects prefers-reduced-motion media query" },
];

export function ChoiceSelectorGroup({
  variant = "checkbox-list",
  className,
}: ChoiceSelectorGroupProps) {
  const [selected, setSelected] = useState<string[]>(["ts", "a11y"]);
  const [radioValue, setRadioValue] = useState<string>("ts");

  const isRadio = variant === "radio-outlined" || variant === "radio-card";
  const allChecked = selected.length === OPTIONS.length;
  const indeterminate = selected.length > 0 && selected.length < OPTIONS.length;

  const toggleItem = (id: string) => {
    if (isRadio) {
      setRadioValue(id);
      return;
    }
    setSelected((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const toggleAll = () => {
    setSelected(allChecked ? [] : OPTIONS.map((o) => o.id));
  };

  return (
    <fieldset className={cn("w-full max-w-md space-y-2.5", className)}>
      <legend className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
        {isRadio ? "Select Primary Preset" : "Component Capabilities"}
      </legend>

      {!isRadio && (
        <button
          type="button"
          onClick={toggleAll}
          className="flex w-full items-center gap-2.5 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-left text-xs font-medium text-zinc-800 hover:bg-zinc-100"
        >
          <span
            className={cn(
              "flex h-4 w-4 items-center justify-center rounded border transition-colors",
              allChecked || indeterminate
                ? "border-zinc-900 bg-zinc-900 text-white"
                : "border-zinc-300 bg-white",
            )}
          >
            {allChecked ? <Check className="h-3 w-3" /> : indeterminate ? <Minus className="h-3 w-3" /> : null}
          </span>
          <span>Select all ({selected.length}/{OPTIONS.length})</span>
        </button>
      )}

      <div className="space-y-2">
        {OPTIONS.map((opt) => {
          const checked = isRadio ? radioValue === opt.id : selected.includes(opt.id);
          return (
            <label
              key={opt.id}
              className={cn(
                "flex cursor-pointer items-start gap-3 rounded-xl border p-3 transition-all",
                checked
                  ? "border-zinc-900 bg-zinc-50/90 shadow-xs"
                  : "border-zinc-200 bg-white hover:border-zinc-300",
              )}
            >
              <input
                type={isRadio ? "radio" : "checkbox"}
                name="choice-selector"
                checked={checked}
                onChange={() => toggleItem(opt.id)}
                className="sr-only"
              />
              <span
                aria-hidden="true"
                className={cn(
                  "mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center border transition-colors",
                  isRadio || variant === "dot-checkbox" ? "rounded-full" : "rounded",
                  checked ? "border-zinc-900 bg-zinc-900 text-white" : "border-zinc-300 bg-white",
                )}
              >
                {checked &&
                  (isRadio || variant === "dot-checkbox" ? (
                    <span className="h-1.5 w-1.5 rounded-full bg-white" />
                  ) : (
                    <Check className="h-3 w-3" />
                  ))}
              </span>
              <span className="space-y-0.5">
                <span className="block text-sm font-medium text-zinc-950">{opt.label}</span>
                {variant === "radio-card" || variant === "checkbox-list" ? (
                  <span className="block text-xs text-zinc-500">{opt.desc}</span>
                ) : null}
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
