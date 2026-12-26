"use client";

import React, { useState } from "react";
import { Bell, Check } from "lucide-react";
import { cn } from "@/lib/utils";

export interface NotificationMenuItem {
  id: string;
  title: string;
  time: string;
  unread: boolean;
}

const INITIAL_ITEMS: NotificationMenuItem[] = [
  { id: "1", title: "PR #142 merged into main", time: "3m ago", unread: true },
  { id: "2", title: "New comment on AddToCartButton", time: "18m ago", unread: true },
  { id: "3", title: "Weekly accessibility report ready", time: "2h ago", unread: false },
];

export function NotificationMenu({ className }: { className?: string }) {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState(INITIAL_ITEMS);
  const unreadCount = items.filter((i) => i.unread).length;

  return (
    <div className={cn("relative inline-block", className)}>
      <button
        type="button"
        aria-label="Open notifications"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="relative inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50"
      >
        <Bell className="h-4 w-4" />
        {unreadCount > 0 && (
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-teal-600" />
        )}
      </button>

      {open && (
        <div className="absolute right-0 z-20 mt-2 w-72 rounded-2xl border border-zinc-200 bg-zinc-50 p-2 shadow-xl">
          <div className="flex items-center justify-between px-2 py-1.5">
            <span className="text-xs font-semibold text-zinc-900">Notifications</span>
            <button
              type="button"
              onClick={() => setItems((prev) => prev.map((i) => ({ ...i, unread: false })))}
              className="inline-flex items-center gap-1 text-[11px] font-medium text-teal-700 hover:underline"
            >
              <Check className="h-3 w-3" /> Mark all read
            </button>
          </div>
          <div className="mt-1 space-y-1.5">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex items-start justify-between gap-2 rounded-xl border border-zinc-200 bg-white p-2.5 text-xs"
              >
                <div className="min-w-0">
                  <p className="font-medium text-zinc-900">{item.title}</p>
                  <p className="mt-0.5 text-[11px] text-zinc-400">{item.time}</p>
                </div>
                {item.unread && <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-teal-600" />}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
