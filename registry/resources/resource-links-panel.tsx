"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

const RESOURCES = [
  { name: "Next.js", desc: "React framework for production", domain: "nextjs.org" },
  { name: "Tailwind CSS", desc: "Utility-first styling engine", domain: "tailwindcss.com" },
  { name: "Lucide", desc: "Crisp open-source icon set", domain: "lucide.dev" },
];

export function ResourceLinksPanel({ title = "Built With", className }: { title?: string; className?: string }) {
  return (
    <div className={cn("w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-5 shadow-xs", className)}>
      <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">{title}</h3>
      <ul className="mt-3 divide-y divide-zinc-100">
        {RESOURCES.map((r) => (
          <li key={r.name} className="flex items-center justify-between py-2.5 text-xs">
            <div>
              <p className="font-semibold text-zinc-950">{r.name}</p>
              <p className="text-zinc-500">{r.desc}</p>
            </div>
            <span className="inline-flex items-center gap-1 font-mono text-[11px] text-zinc-500">
              {r.domain} <ArrowUpRight className="h-3 w-3" />
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
