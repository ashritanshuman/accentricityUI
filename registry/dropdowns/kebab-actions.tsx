"use client";

import React, { useState } from "react";
import { Archive, Copy, MoreVertical, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

export interface KebabActionsProps {
  title?: string;
  subtitle?: string;
  className?: string;
}

export function KebabActions({
  title = "Design System Audit",
  subtitle = "Updated 12 minutes ago · v2.4",
  className,
}: KebabActionsProps) {
  const [expanded, setExpanded] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  return (
    <div
      className={cn(
        "w-full max-w-sm overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-xs",
        className,
      )}
    >
      <div className="flex items-center justify-between px-4 py-3">
        <div>
          <p className="text-sm font-semibold text-zinc-950">{title}</p>
          <p className="text-xs text-zinc-500">{status ?? subtitle}</p>
        </div>
        <button
          type="button"
          aria-label="Toggle row actions"
          aria-expanded={expanded}
          onClick={() => setExpanded((e) => !e)}
          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900"
        >
          <MoreVertical className="h-4 w-4" />
        </button>
      </div>

      {expanded && (
        <div className="grid grid-cols-3 border-t border-zinc-100 bg-zinc-50/80 text-xs">
          <button
            type="button"
            onClick={() => {
              setStatus("Duplicated");
              setExpanded(false);
            }}
            className="flex cursor-pointer items-center justify-center gap-1.5 py-2.5 font-medium text-zinc-700 hover:bg-zinc-100"
          >
            <Copy className="h-3.5 w-3.5" /> Duplicate
          </button>
          <button
            type="button"
            onClick={() => {
              setStatus("Archived");
              setExpanded(false);
            }}
            className="flex cursor-pointer items-center justify-center gap-1.5 border-x border-zinc-200/70 py-2.5 font-medium text-zinc-700 hover:bg-zinc-100"
          >
            <Archive className="h-3.5 w-3.5" /> Archive
          </button>
          <button
            type="button"
            onClick={() => {
              setStatus("Moved to trash");
              setExpanded(false);
            }}
            className="flex cursor-pointer items-center justify-center gap-1.5 py-2.5 font-medium text-red-600 hover:bg-red-50"
          >
            <Trash2 className="h-3.5 w-3.5" /> Delete
          </button>
        </div>
      )}
    </div>
  );
}
