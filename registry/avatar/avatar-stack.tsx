"use client";

import React, { useState } from "react";
import { BadgeCheck } from "lucide-react";
import { cn } from "@/lib/utils";

export interface AvatarStackProps {
  variant?: "overlap" | "labeled" | "verified";
  className?: string;
}

const MEMBERS = [
  { id: "m1", initials: "EL", name: "Elena Lin", role: "Design Systems", bg: "bg-indigo-600" },
  { id: "m2", initials: "MR", name: "Marcus Reed", role: "Frontend Eng", bg: "bg-teal-600" },
  { id: "m3", initials: "SK", name: "Sana Kapoor", role: "A11y Lead", bg: "bg-amber-600" },
  { id: "m4", initials: "DJ", name: "Devon Jones", role: "Staff UI", bg: "bg-rose-600" },
];

export function AvatarStack({ variant = "overlap", className }: AvatarStackProps) {
  const [selectedId, setSelectedId] = useState<string>(MEMBERS[0].id);
  const active = MEMBERS.find((m) => m.id === selectedId) ?? MEMBERS[0];

  return (
    <div className={cn("inline-flex flex-col items-start gap-2.5", className)}>
      <div className="flex items-center">
        <div className="flex -space-x-2.5">
          {MEMBERS.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setSelectedId(m.id)}
              aria-label={`Select ${m.name}`}
              aria-pressed={selectedId === m.id}
              className={cn(
                "relative flex h-10 w-10 items-center justify-center rounded-full border-2 border-white text-xs font-semibold text-white transition-transform hover:-translate-y-0.5 focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-zinc-900",
                m.bg,
                selectedId === m.id && "z-10 ring-2 ring-zinc-900",
              )}
            >
              {m.initials}
            </button>
          ))}
          <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-zinc-100 text-xs font-semibold text-zinc-700">
            +12
          </span>
        </div>

        {variant !== "overlap" && (
          <div className="ml-3 flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs text-zinc-700 shadow-xs">
            <span className="font-semibold text-zinc-950">{active.name}</span>
            {variant === "verified" && (
              <BadgeCheck className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
            )}
            <span className="text-zinc-400">·</span>
            <span className="text-zinc-500">{active.role}</span>
          </div>
        )}
      </div>

      {variant === "overlap" && (
        <p className="text-xs text-zinc-600">
          Selected collaborator: <span className="font-medium text-zinc-950">{active.name}</span> ({active.role})
        </p>
      )}
    </div>
  );
}
