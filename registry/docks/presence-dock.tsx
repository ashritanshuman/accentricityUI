"use client";

import React, { useState } from "react";
import { Users } from "lucide-react";
import { cn } from "@/lib/utils";

const COLLABORATORS = [
  { id: "1", name: "Aria Chen", role: "Design Systems", initials: "AC", color: "bg-teal-600", online: true },
  { id: "2", name: "Leo Kim", role: "Frontend Eng", initials: "LK", color: "bg-amber-600", online: true },
  { id: "3", name: "Samira Rao", role: "Accessibility", initials: "SR", color: "bg-indigo-600", online: false },
];

export function PresenceDock({ className }: { className?: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className={cn("relative inline-flex flex-col items-center gap-2", className)}>
      {open && (
        <div className="w-60 rounded-2xl border border-zinc-200 bg-white p-2.5 shadow-xl">
          <p className="px-2 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
            Active Collaborators
          </p>
          <ul className="space-y-1">
            {COLLABORATORS.map((m) => (
              <li key={m.id} className="flex items-center justify-between rounded-xl px-2 py-1.5 text-xs hover:bg-zinc-50">
                <div className="flex items-center gap-2">
                  <span className={cn("flex h-7 w-7 items-center justify-center rounded-full font-mono text-[10px] font-semibold text-white", m.color)}>
                    {m.initials}
                  </span>
                  <div>
                    <p className="font-medium text-zinc-900">{m.name}</p>
                    <p className="text-[10px] text-zinc-500">{m.role}</p>
                  </div>
                </div>
                <span className={cn("h-2 w-2 rounded-full", m.online ? "bg-emerald-500" : "bg-zinc-300")} />
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="inline-flex items-center gap-2 rounded-2xl border border-zinc-200 bg-white/90 px-3 py-2 shadow-md backdrop-blur-md">
        <div className="flex -space-x-2">
          {COLLABORATORS.map((m) => (
            <span
              key={m.id}
              title={`${m.name} (${m.online ? "Online" : "Away"})`}
              className={cn(
                "flex h-9 w-9 items-center justify-center rounded-xl border-2 border-white font-mono text-xs font-semibold text-white shadow-xs",
                m.color,
              )}
            >
              {m.initials}
            </span>
          ))}
        </div>
        <button
          type="button"
          aria-expanded={open}
          aria-label="Toggle collaborator list"
          onClick={() => setOpen((o) => !o)}
          className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-xl bg-zinc-100 px-3 text-xs font-medium text-zinc-700 hover:bg-zinc-200/80"
        >
          <Users className="h-3.5 w-3.5" />
          3 active
        </button>
      </div>
    </div>
  );
}
