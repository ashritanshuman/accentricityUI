"use client";

import React, { useState } from "react";
import { Github, Globe, Linkedin } from "lucide-react";
import { cn } from "@/lib/utils";

export interface TeamDirectorySectionProps {
  variant?: "profile-cards" | "leadership-grid" | "compact-strip";
  className?: string;
}

const TEAM = [
  { name: "Elena Vasquez", role: "Principal Architect", dept: "Engineering", initials: "EV", color: "bg-teal-700" },
  { name: "Liam Nakamura", role: "Design Systems Lead", dept: "Design", initials: "LN", color: "bg-indigo-600" },
  { name: "Priya Menon", role: "Accessibility Specialist", dept: "Quality", initials: "PM", color: "bg-amber-600" },
  { name: "Noah Lindholm", role: "Frontend Engineer", dept: "Engineering", initials: "NL", color: "bg-zinc-900" },
];

export function TeamDirectorySection({
  variant = "profile-cards",
  className,
}: TeamDirectorySectionProps) {
  const [dept, setDept] = useState("All");
  const visible = dept === "All" ? TEAM : TEAM.filter((m) => m.dept === dept);

  return (
    <section aria-label="Team directory" className={cn("w-full space-y-6 rounded-3xl border border-zinc-200 bg-white p-6 sm:p-10", className)}>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-teal-700">Core Maintainers</p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-zinc-950">Built by practitioners.</h2>
        </div>

        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter team by department">
          {["All", "Engineering", "Design", "Quality"].map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setDept(d)}
              className={cn(
                "rounded-full border px-3 py-1 text-xs font-medium transition-colors",
                dept === d ? "border-zinc-900 bg-zinc-900 text-white" : "border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-50",
              )}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {visible.map((m) => (
          <article
            key={m.name}
            className={cn(
              "rounded-2xl border border-zinc-200 p-5 transition-all hover:shadow-sm",
              variant === "leadership-grid" ? "bg-zinc-50/70" : "bg-white",
            )}
          >
            <div className={cn("flex h-12 w-12 items-center justify-center rounded-2xl text-sm font-semibold text-white", m.color)}>
              {m.initials}
            </div>
            <h3 className="mt-4 text-sm font-semibold text-zinc-950">{m.name}</h3>
            <p className="text-xs text-zinc-500">{m.role}</p>

            {variant !== "compact-strip" && (
              <div className="mt-4 flex items-center gap-2 text-zinc-400">
                <span aria-label="GitHub" className="rounded-md border border-zinc-200 p-1.5 hover:text-zinc-900">
                  <Github className="h-3.5 w-3.5" />
                </span>
                <span aria-label="LinkedIn" className="rounded-md border border-zinc-200 p-1.5 hover:text-zinc-900">
                  <Linkedin className="h-3.5 w-3.5" />
                </span>
                <span aria-label="Website" className="rounded-md border border-zinc-200 p-1.5 hover:text-zinc-900">
                  <Globe className="h-3.5 w-3.5" />
                </span>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
