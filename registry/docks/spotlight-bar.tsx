"use client";

import React, { useMemo, useState } from "react";
import { ArrowRight, Command, Search } from "lucide-react";
import { cn } from "@/lib/utils";

const COMMANDS = [
  { id: "new-comp", label: "Create new component", group: "Actions" },
  { id: "tokens", label: "Inspect design tokens", group: "System" },
  { id: "theme", label: "Toggle preview surface", group: "Playground" },
  { id: "export", label: "Export TSX bundle", group: "Build" },
];

export function SpotlightBar({ className }: { className?: string }) {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<string | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const filtered = useMemo(
    () =>
      COMMANDS.filter((c) =>
        c.label.toLowerCase().includes(query.trim().toLowerCase()),
      ),
    [query],
  );

  return (
    <div
      className={cn(
        "w-full max-w-md overflow-hidden rounded-2xl border border-zinc-200 bg-white/95 shadow-xl backdrop-blur-xl",
        className,
      )}
    >
      <div className="flex items-center gap-2.5 border-b border-zinc-100 px-3.5 py-2.5">
        <Search className="h-4 w-4 text-zinc-400" />
        <input
          type="text"
          value={query}
          aria-label="Spotlight command input"
          onChange={(e) => {
            setQuery(e.target.value);
            setActiveIdx(0);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown" && filtered.length) {
              e.preventDefault();
              setActiveIdx((i) => (i + 1) % filtered.length);
            } else if (e.key === "ArrowUp" && filtered.length) {
              e.preventDefault();
              setActiveIdx((i) => (i - 1 + filtered.length) % filtered.length);
            } else if (e.key === "Enter" && filtered[activeIdx]) {
              setSelected(filtered[activeIdx].label);
            }
          }}
          placeholder="Run a command..."
          className="w-full bg-transparent text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none"
        />
        <span className="inline-flex items-center gap-0.5 rounded border border-zinc-200 bg-zinc-50 px-1.5 py-0.5 font-mono text-[10px] text-zinc-500">
          <Command className="h-2.5 w-2.5" />K
        </span>
      </div>

      <ul className="p-1.5">
        {filtered.map((cmd, idx) => (
          <li key={cmd.id}>
            <button
              type="button"
              onClick={() => setSelected(cmd.label)}
              onMouseEnter={() => setActiveIdx(idx)}
              className={cn(
                "flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-xs transition-colors",
                idx === activeIdx ? "bg-zinc-100 text-zinc-950" : "text-zinc-600",
              )}
            >
              <span className="font-medium">{cmd.label}</span>
              <span className="flex items-center gap-1.5 text-[11px] text-zinc-400">
                {cmd.group}
                <ArrowRight className="h-3 w-3" />
              </span>
            </button>
          </li>
        ))}
      </ul>
      {selected && (
        <div className="border-t border-zinc-100 bg-zinc-50 px-3.5 py-1.5 text-[11px] text-teal-700">
          Executed: {selected}
        </div>
      )}
    </div>
  );
}
