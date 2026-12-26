"use client";

import React, { useState } from "react";
import { ChevronDown, LogOut, MessageSquare, Settings, User } from "lucide-react";
import { cn } from "@/lib/utils";

export function UserMenu({
  name = "Maya Lin",
  email = "maya@openui.dev",
  className,
}: {
  name?: string;
  email?: string;
  className?: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className={cn("relative inline-block", className)}>
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="flex cursor-pointer items-center gap-2.5 rounded-full border border-zinc-200 bg-white py-1.5 pl-1.5 pr-3 text-left shadow-xs hover:bg-zinc-50"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-zinc-900 font-mono text-xs font-semibold text-white">
          ML
        </span>
        <div className="hidden sm:block">
          <p className="text-xs font-semibold leading-none text-zinc-900">{name}</p>
          <p className="mt-0.5 text-[11px] leading-none text-zinc-500">{email}</p>
        </div>
        <ChevronDown className="h-3.5 w-3.5 text-zinc-400" />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 z-20 mt-2 w-56 rounded-2xl border border-zinc-200 bg-white p-1.5 shadow-xl"
        >
          {[
            { label: "Profile", shortcut: "⇧P", icon: User },
            { label: "Messages", shortcut: "⌘M", icon: MessageSquare },
            { label: "Settings", shortcut: "⌘,", icon: Settings },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                type="button"
                role="menuitem"
                onClick={() => setOpen(false)}
                className="flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-xs font-medium text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950"
              >
                <span className="flex items-center gap-2">
                  <Icon className="h-3.5 w-3.5 text-zinc-500" />
                  {item.label}
                </span>
                <kbd className="font-mono text-[10px] text-zinc-400">{item.shortcut}</kbd>
              </button>
            );
          })}
          <div className="my-1 border-t border-zinc-100" />
          <button
            type="button"
            role="menuitem"
            onClick={() => setOpen(false)}
            className="flex w-full cursor-pointer items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-red-600 hover:bg-red-50"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign out
          </button>
        </div>
      )}
    </div>
  );
}
