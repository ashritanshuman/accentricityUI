"use client";

import React, { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Download, Link2, Share2 } from "lucide-react";
import { cn } from "@/lib/utils";

export interface QuickActionDropdownProps {
  variant?: "quick-action" | "user-select";
  label?: string;
  className?: string;
}

const CHOICES = [
  { id: "copy", label: "Copy Permalink", icon: Link2 },
  { id: "export", label: "Export JSON Schema", icon: Download },
  { id: "share", label: "Share Preview URL", icon: Share2 },
];

export function QuickActionDropdown({
  variant = "quick-action",
  label,
  className,
}: QuickActionDropdownProps) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(CHOICES[0].id);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const current = CHOICES.find((c) => c.id === selected) ?? CHOICES[0];

  return (
    <div ref={rootRef} className={cn("relative inline-block text-left", className)}>
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className={cn(
          "inline-flex h-10 items-center justify-between gap-2.5 rounded-xl border border-zinc-200 bg-white px-4 text-xs font-medium text-zinc-900 shadow-xs hover:bg-zinc-50",
          variant === "user-select" && "min-w-[200px]",
        )}
      >
        <span>{label || (variant === "user-select" ? current.label : "Quick Actions")}</span>
        <ChevronDown className={cn("h-3.5 w-3.5 text-zinc-400 transition-transform", open && "rotate-180")} />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute left-0 z-30 mt-2 w-56 rounded-xl border border-zinc-200 bg-white p-1.5 shadow-lg"
        >
          {CHOICES.map((c) => {
            const Icon = c.icon;
            const active = selected === c.id;
            return (
              <button
                key={c.id}
                type="button"
                role="menuitem"
                onClick={() => {
                  setSelected(c.id);
                  setOpen(false);
                }}
                className={cn(
                  "flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-xs transition-colors",
                  active ? "bg-zinc-100 font-medium text-zinc-950" : "text-zinc-700 hover:bg-zinc-50",
                )}
              >
                <span className="flex items-center gap-2">
                  <Icon className="h-3.5 w-3.5 text-zinc-500" />
                  {c.label}
                </span>
                {active && <Check className="h-3.5 w-3.5 text-teal-700" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
