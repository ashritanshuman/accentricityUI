"use client";

import React, { useEffect, useRef, useState } from "react";
import { Copy, Edit3, Folder, FolderInput, Pin, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

export interface FileMenuProps {
  folderName?: string;
  onAction?: (action: string) => void;
  className?: string;
}

const ITEMS = [
  { id: "rename", label: "Rename", shortcut: "⌘R", icon: Edit3 },
  { id: "duplicate", label: "Duplicate", shortcut: "⌘D", icon: Copy },
  { id: "pin", label: "Pin to sidebar", shortcut: "⌘P", icon: Pin },
  { id: "move", label: "Move to folder", shortcut: "⇧M", icon: FolderInput },
  { id: "delete", label: "Delete", shortcut: "⌫", icon: Trash2, danger: true },
];

export function FileMenu({
  folderName = "Design Tokens",
  onAction,
  className,
}: FileMenuProps) {
  const [open, setOpen] = useState(false);
  const [lastAction, setLastAction] = useState<string | null>(null);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  return (
    <div ref={ref} className={cn("relative inline-flex flex-col items-center gap-2", className)}>
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        onContextMenu={(e) => {
          e.preventDefault();
          setOpen(true);
        }}
        className="flex cursor-pointer flex-col items-center gap-1.5 rounded-2xl border border-zinc-200 bg-white px-5 py-4 text-xs font-medium text-zinc-800 shadow-xs transition-colors hover:bg-zinc-50"
      >
        <Folder className="h-7 w-7 text-amber-500" />
        <span>{folderName}</span>
      </button>

      {lastAction && (
        <span className="font-mono text-[11px] text-zinc-500">Action: {lastAction}</span>
      )}

      {open && (
        <div
          role="menu"
          className="absolute top-full z-20 mt-2 w-52 rounded-xl border border-zinc-200 bg-white p-1.5 shadow-xl"
        >
          {ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                role="menuitem"
                onClick={() => {
                  setLastAction(item.label);
                  onAction?.(item.id);
                  setOpen(false);
                }}
                className={cn(
                  "flex w-full cursor-pointer items-center justify-between rounded-lg px-2.5 py-2 text-xs transition-colors",
                  item.danger
                    ? "text-red-600 hover:bg-red-50"
                    : "text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950",
                )}
              >
                <span className="flex items-center gap-2">
                  <Icon className="h-3.5 w-3.5" />
                  {item.label}
                </span>
                <kbd className="font-mono text-[10px] text-zinc-400">{item.shortcut}</kbd>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
