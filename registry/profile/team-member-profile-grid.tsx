"use client";

import React from "react";
import { cn } from "@/lib/utils";

const MEMBERS = [
  { name: "Aria Chen", role: "Systems Lead", initials: "AC", color: "from-teal-500 to-emerald-600" },
  { name: "Leo Kim", role: "Staff Frontend", initials: "LK", color: "from-sky-500 to-indigo-600" },
  { name: "Samira Rao", role: "A11y Architect", initials: "SR", color: "from-amber-500 to-rose-600" },
];

export function TeamMemberProfileGrid({ className }: { className?: string }) {
  return (
    <div className={cn("grid w-full max-w-2xl gap-4 sm:grid-cols-3", className)}>
      {MEMBERS.map((m) => (
        <div key={m.name} className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-xs">
          <div className={cn("flex aspect-[4/3] items-center justify-center rounded-xl bg-gradient-to-br text-lg font-semibold text-white", m.color)}>
            {m.initials}
          </div>
          <h3 className="mt-3 text-sm font-semibold text-zinc-950">{m.name}</h3>
          <p className="text-xs text-zinc-500">{m.role}</p>
        </div>
      ))}
    </div>
  );
}
