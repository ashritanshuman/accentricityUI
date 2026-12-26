"use client";

import React from "react";
import { cn } from "@/lib/utils";

const TEAM = [
  { name: "Aria Chen", email: "aria@openui.dev", role: "Design Systems", status: "Active", initials: "AC" },
  { name: "Leo Kim", email: "leo@openui.dev", role: "Frontend Eng", status: "Active", initials: "LK" },
  { name: "Samira Rao", email: "samira@openui.dev", role: "A11y Lead", status: "Away", initials: "SR" },
];

export function TeamMembersTable({ className }: { className?: string }) {
  return (
    <div className={cn("w-full max-w-2xl overflow-x-auto rounded-2xl border border-zinc-200 bg-white shadow-xs", className)}>
      <table className="w-full text-left text-xs">
        <thead className="border-b border-zinc-200 bg-zinc-50 text-zinc-500">
          <tr>
            <th className="px-4 py-3 font-medium">Member</th>
            <th className="px-4 py-3 font-medium">Role</th>
            <th className="px-4 py-3 text-right font-medium">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-100">
          {TEAM.map((m) => (
            <tr key={m.email} className="hover:bg-zinc-50/70">
              <td className="px-4 py-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-900 font-mono text-[11px] font-semibold text-white">
                    {m.initials}
                  </span>
                  <div>
                    <p className="font-semibold text-zinc-950">{m.name}</p>
                    <p className="text-[11px] text-zinc-500">{m.email}</p>
                  </div>
                </div>
              </td>
              <td className="px-4 py-3 text-zinc-700">{m.role}</td>
              <td className="px-4 py-3 text-right">
                <span className={cn("rounded-full px-2 py-0.5 text-[11px] font-medium", m.status === "Active" ? "bg-emerald-50 text-emerald-700" : "bg-zinc-100 text-zinc-600")}>
                  {m.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
