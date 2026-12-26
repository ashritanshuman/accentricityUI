"use client";

import React, { useId, useState } from "react";
import { Github, Globe, Plus, Share2 } from "lucide-react";
import { cn } from "@/lib/utils";

export interface DirectionalTooltipProps {
  variant?: "directional" | "social-icons" | "add-library";
  className?: string;
}

export function DirectionalTooltip({
  variant = "directional",
  className,
}: DirectionalTooltipProps) {
  const [activeTip, setActiveTip] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const tipId = useId();

  if (variant === "social-icons") {
    const items = [
      { id: "gh", label: "GitHub Repository", icon: Github },
      { id: "web", label: "Open Documentation", icon: Globe },
      { id: "share", label: "Copy Permalink", icon: Share2 },
    ];
    return (
      <div className={cn("inline-flex items-center gap-3", className)}>
        {items.map((item) => {
          const Icon = item.icon;
          const visible = activeTip === item.id;
          return (
            <div key={item.id} className="relative inline-flex">
              <button
                type="button"
                aria-describedby={visible ? `${tipId}-${item.id}` : undefined}
                aria-label={item.label}
                onMouseEnter={() => setActiveTip(item.id)}
                onMouseLeave={() => setActiveTip(null)}
                onFocus={() => setActiveTip(item.id)}
                onBlur={() => setActiveTip(null)}
                onKeyDown={(e) => e.key === "Escape" && setActiveTip(null)}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-700 shadow-xs hover:bg-zinc-50 hover:text-zinc-950"
              >
                <Icon className="h-4 w-4" />
              </button>
              {visible && (
                <div
                  id={`${tipId}-${item.id}`}
                  role="tooltip"
                  className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-zinc-950 px-2.5 py-1 text-[11px] font-medium text-white shadow-md"
                >
                  {item.label}
                </div>
              )}
            </div>
          );
        })}
      </div>
    );
  }

  if (variant === "add-library") {
    const visible = activeTip === "add";
    return (
      <div className={cn("relative inline-flex", className)}>
        <button
          type="button"
          onClick={() => setSaved((s) => !s)}
          onMouseEnter={() => setActiveTip("add")}
          onMouseLeave={() => setActiveTip(null)}
          onFocus={() => setActiveTip("add")}
          onBlur={() => setActiveTip(null)}
          aria-describedby={visible ? tipId : undefined}
          className="inline-flex h-10 items-center gap-2 rounded-xl bg-zinc-950 px-4 text-xs font-semibold text-white hover:bg-zinc-800"
        >
          <Plus className="h-3.5 w-3.5" />
          {saved ? "Added to Library" : "Add to Library"}
        </button>
        {visible && (
          <div
            id={tipId}
            role="tooltip"
            className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-zinc-900 px-2.5 py-1 text-[11px] text-white shadow-md"
          >
            {saved ? "Saved in personal collection" : "Bookmark this component"}
          </div>
        )}
      </div>
    );
  }

  const dirs = [
    { id: "top", label: "Top", pos: "-top-9 left-1/2 -translate-x-1/2" },
    { id: "right", label: "Right", pos: "left-full top-1/2 ml-2 -translate-y-1/2" },
    { id: "bottom", label: "Bottom", pos: "-bottom-9 left-1/2 -translate-x-1/2" },
    { id: "left", label: "Left", pos: "right-full top-1/2 mr-2 -translate-y-1/2" },
  ];

  return (
    <div className={cn("flex flex-wrap items-center gap-3", className)}>
      {dirs.map((d) => {
        const visible = activeTip === d.id;
        return (
          <div key={d.id} className="relative inline-flex">
            <button
              type="button"
              onMouseEnter={() => setActiveTip(d.id)}
              onMouseLeave={() => setActiveTip(null)}
              onFocus={() => setActiveTip(d.id)}
              onBlur={() => setActiveTip(null)}
              onKeyDown={(e) => e.key === "Escape" && setActiveTip(null)}
              aria-describedby={visible ? `${tipId}-${d.id}` : undefined}
              className="rounded-xl border border-zinc-200 bg-white px-3.5 py-2 text-xs font-medium text-zinc-800 shadow-xs hover:bg-zinc-50"
            >
              {d.label} Tip
            </button>
            {visible && (
              <div
                id={`${tipId}-${d.id}`}
                role="tooltip"
                className={cn(
                  "pointer-events-none absolute z-30 whitespace-nowrap rounded-lg bg-zinc-950 px-2.5 py-1 text-[11px] font-medium text-white shadow-md",
                  d.pos,
                )}
              >
                Tooltip on {d.label.toLowerCase()}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
