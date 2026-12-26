"use client";

import React from "react";
import { Code2, Mail } from "lucide-react";
import { cn } from "@/lib/utils";

export function TeamMemberCard({
  name = "Kai Watanabe",
  role = "Design Systems Architect",
  bio = "Crafts accessible motion primitives and cross-platform token pipelines.",
  className,
}: {
  name?: string;
  role?: string;
  bio?: string;
  className?: string;
}) {
  return (
    <div className={cn("group w-64 overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-xs", className)}>
      <div className="relative flex h-44 items-center justify-center bg-gradient-to-br from-zinc-800 to-teal-900 text-3xl font-semibold text-white">
        KW
        <div className="absolute right-3 top-3 flex gap-1.5 opacity-0 transition-opacity group-hover:opacity-100 motion-reduce:transition-none">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-zinc-900 shadow">
            <Code2 className="h-3.5 w-3.5" />
          </span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-zinc-900 shadow">
            <Mail className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
      <div className="p-4">
        <p className="text-[11px] font-medium uppercase tracking-wider text-teal-700">{role}</p>
        <h3 className="mt-0.5 text-base font-semibold text-zinc-950">{name}</h3>
        <p className="mt-1.5 text-xs leading-relaxed text-zinc-500">{bio}</p>
      </div>
    </div>
  );
}
