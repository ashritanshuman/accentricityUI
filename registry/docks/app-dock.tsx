"use client";

import React, { useState } from "react";
import { Calendar, Compass, Folder, Mail, Music, Settings } from "lucide-react";
import { cn } from "@/lib/utils";

const APPS = [
  { id: "finder", label: "Files", icon: Folder, color: "bg-sky-500" },
  { id: "mail", label: "Mail", icon: Mail, color: "bg-blue-600" },
  { id: "calendar", label: "Calendar", icon: Calendar, color: "bg-rose-500" },
  { id: "music", label: "Music", icon: Music, color: "bg-pink-600" },
  { id: "safari", label: "Browser", icon: Compass, color: "bg-teal-600" },
  { id: "settings", label: "Settings", icon: Settings, color: "bg-zinc-700" },
];

export function AppDock({ className }: { className?: string }) {
  const [activeId, setActiveId] = useState("finder");

  return (
    <nav
      aria-label="App launcher dock"
      className={cn(
        "inline-flex items-end gap-2 rounded-2xl border border-zinc-200/90 bg-white/85 px-3 py-2.5 shadow-lg backdrop-blur-xl",
        className,
      )}
    >
      {APPS.map((app) => {
        const Icon = app.icon;
        const active = activeId === app.id;
        return (
          <button
            key={app.id}
            type="button"
            aria-label={app.label}
            aria-pressed={active}
            onClick={() => setActiveId(app.id)}
            className="group relative flex cursor-pointer flex-col items-center gap-1 focus-visible:outline-none"
          >
            <span className="pointer-events-none -top-8 hidden rounded-md bg-zinc-900 px-2 py-0.5 text-[10px] font-medium text-white group-hover:absolute group-hover:block">
              {app.label}
            </span>
            <span
              className={cn(
                "flex h-11 w-11 items-center justify-center rounded-xl text-white shadow-sm transition-transform duration-200 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:-translate-y-1.5 group-hover:scale-110 motion-reduce:transition-none",
                app.color,
              )}
            >
              <Icon className="h-5 w-5" />
            </span>
            <span
              className={cn(
                "h-1 w-1 rounded-full transition-opacity",
                active ? "bg-zinc-900 opacity-100" : "opacity-0",
              )}
            />
          </button>
        );
      })}
    </nav>
  );
}
