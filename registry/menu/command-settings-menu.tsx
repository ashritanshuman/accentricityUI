"use client";

import React, { useState } from "react";
import { Check, Copy, Edit3, LogOut, Settings, Shield, Trash2, User } from "lucide-react";
import { cn } from "@/lib/utils";

export interface CommandSettingsMenuProps {
  variant?: "settings" | "actions-popup" | "select-menu";
  className?: string;
}

const ITEMS = [
  { id: "profile", label: "Workspace Profile", shortcut: "⌘P", icon: User },
  { id: "security", label: "Security & Tokens", shortcut: "⌘S", icon: Shield },
  { id: "preferences", label: "Editor Preferences", shortcut: "⌘,", icon: Settings },
  { id: "duplicate", label: "Duplicate Preset", shortcut: "⌘D", icon: Copy },
  { id: "rename", label: "Rename Namespace", shortcut: "⌘R", icon: Edit3 },
];

export function CommandSettingsMenu({
  variant = "settings",
  className,
}: CommandSettingsMenuProps) {
  const [selectedId, setSelectedId] = useState("profile");
  const [lastAction, setLastAction] = useState("Ready");

  return (
    <div className={cn("w-full max-w-xs overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-md", className)}>
      <div className="border-b border-zinc-100 px-3.5 py-2.5">
        <p className="text-xs font-semibold text-zinc-950">
          {variant === "actions-popup"
            ? "Quick Actions"
            : variant === "select-menu"
              ? "Select Configuration"
              : "Workspace Settings"}
        </p>
        <p className="text-[11px] text-zinc-500">Status: {lastAction}</p>
      </div>

      <div role="menu" aria-label="Settings menu" className="p-1.5">
        {ITEMS.map((item) => {
          const Icon = item.icon;
          const active = selectedId === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role={variant === "select-menu" ? "menuitemradio" : "menuitem"}
              aria-checked={variant === "select-menu" ? active : undefined}
              onClick={() => {
                setSelectedId(item.id);
                setLastAction(`Selected "${item.label}"`);
              }}
              className={cn(
                "flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-xs transition-colors",
                active ? "bg-zinc-100 font-medium text-zinc-950" : "text-zinc-700 hover:bg-zinc-50",
              )}
            >
              <span className="flex items-center gap-2.5">
                <Icon className="h-3.5 w-3.5 text-zinc-500" />
                <span>{item.label}</span>
              </span>
              {variant === "select-menu" ? (
                active && <Check className="h-3.5 w-3.5 text-teal-700" />
              ) : (
                <kbd className="font-mono text-[10px] text-zinc-400">{item.shortcut}</kbd>
              )}
            </button>
          );
        })}

        {variant === "actions-popup" && (
          <button
            type="button"
            role="menuitem"
            onClick={() => setLastAction("Deleted draft item")}
            className="mt-1 flex w-full items-center gap-2.5 rounded-xl border-t border-zinc-100 px-2.5 py-2 text-xs font-medium text-rose-600 hover:bg-rose-50"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Delete Draft
          </button>
        )}

        {variant === "settings" && (
          <button
            type="button"
            role="menuitem"
            onClick={() => setLastAction("Signed out of preview")}
            className="mt-1 flex w-full items-center gap-2.5 rounded-xl border-t border-zinc-100 px-2.5 py-2 text-xs font-medium text-zinc-600 hover:bg-zinc-50"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </button>
        )}
      </div>
    </div>
  );
}
