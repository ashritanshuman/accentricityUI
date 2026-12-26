"use client";

import React, { useState } from "react";
import { Eraser, Hand, MousePointer, PenTool, Square, Type } from "lucide-react";
import { cn } from "@/lib/utils";

const TOOLS = [
  { id: "select", label: "Select (V)", icon: MousePointer },
  { id: "hand", label: "Pan (H)", icon: Hand },
  { id: "pen", label: "Pen (P)", icon: PenTool },
  { id: "rect", label: "Frame (F)", icon: Square },
  { id: "text", label: "Text (T)", icon: Type },
  { id: "erase", label: "Erase (E)", icon: Eraser },
];

export function EditorToolDock({ className }: { className?: string }) {
  const [active, setActive] = useState("select");

  return (
    <div
      role="toolbar"
      aria-label="Editor tools"
      className={cn(
        "inline-flex flex-col gap-1.5 rounded-2xl border border-zinc-200 bg-white/90 p-2 shadow-lg backdrop-blur-xl",
        className,
      )}
    >
      {TOOLS.map((tool) => {
        const Icon = tool.icon;
        const selected = active === tool.id;
        return (
          <button
            key={tool.id}
            type="button"
            title={tool.label}
            aria-label={tool.label}
            aria-pressed={selected}
            onClick={() => setActive(tool.id)}
            className={cn(
              "flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl transition-all duration-150 hover:scale-105 motion-reduce:transition-none",
              selected
                ? "bg-zinc-900 text-white shadow-xs"
                : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950",
            )}
          >
            <Icon className="h-4 w-4" />
          </button>
        );
      })}
    </div>
  );
}
