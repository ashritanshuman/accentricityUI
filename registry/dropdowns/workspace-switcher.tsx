"use client";

import React, { useState } from "react";
import { Check, ChevronsUpDown } from "lucide-react";
import { cn } from "@/lib/utils";

const WORKSPACES = [
  { id: "core", name: "Core Design System", plan: "OSS" },
  { id: "web", name: "Marketing Web", plan: "Team" },
  { id: "docs", name: "Developer Docs", plan: "Public" },
];

export function WorkspaceSwitcher({ className }: { className?: string }) {
  const [expanded, setExpanded] = useState(false);
  const [activeId, setActiveId] = useState("core");
  const current = WORKSPACES.find((w) => w.id === activeId) ?? WORKSPACES[0];

  return (
    <div
      className={cn(
        "w-64 overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-xs",
        className,
      )}
    >
      <button
        type="button"
        aria-expanded={expanded}
        onClick={() => setExpanded((e) => !e)}
        className="flex w-full cursor-pointer items-center justify-between px-3.5 py-2.5 text-left hover:bg-zinc-50"
      >
        <div>
          <p className="text-xs font-semibold text-zinc-950">{current.name}</p>
          <p className="text-[11px] text-zinc-500">{current.plan} workspace</p>
        </div>
        <ChevronsUpDown className="h-4 w-4 text-zinc-400" />
      </button>

      {expanded && (
        <div className="border-t border-zinc-100 bg-zinc-50/70 p-1.5">
          {WORKSPACES.map((ws) => (
            <button
              key={ws.id}
              type="button"
              onClick={() => {
                setActiveId(ws.id);
                setExpanded(false);
              }}
              className={cn(
                "flex w-full cursor-pointer items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs",
                ws.id === activeId
                  ? "bg-white font-semibold text-zinc-950 shadow-xs"
                  : "text-zinc-600 hover:bg-white/70",
              )}
            >
              <span>{ws.name}</span>
              {ws.id === activeId && <Check className="h-3.5 w-3.5 text-teal-700" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
