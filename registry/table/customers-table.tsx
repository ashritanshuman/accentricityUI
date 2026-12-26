"use client";

import React from "react";
import { cn } from "@/lib/utils";

const CUSTOMERS = [
  { name: "Acme Labs", plan: "Enterprise", active: "2m ago", mrr: "$1,400" },
  { name: "Northstar AI", plan: "Pro", active: "1h ago", mrr: "$290" },
  { name: "Kestrel Studio", plan: "Team", active: "4h ago", mrr: "$120" },
  { name: "Verve Systems", plan: "Pro", active: "1d ago", mrr: "$290" },
];

export function CustomersTable({ className }: { className?: string }) {
  return (
    <div className={cn("w-full max-w-2xl overflow-x-auto rounded-2xl border border-zinc-200 bg-white shadow-xs", className)}>
      <table className="w-full text-left text-xs">
        <thead className="border-b border-zinc-200 bg-zinc-50 text-zinc-500">
          <tr>
            <th className="px-4 py-3 font-medium">Customer</th>
            <th className="px-4 py-3 font-medium">Plan</th>
            <th className="px-4 py-3 font-medium">Last Active</th>
            <th className="px-4 py-3 text-right font-medium">MRR</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-100">
          {CUSTOMERS.map((c) => (
            <tr key={c.name} className="hover:bg-zinc-50/70">
              <td className="px-4 py-3 font-semibold text-zinc-950">{c.name}</td>
              <td className="px-4 py-3">
                <span className="rounded-full border border-zinc-200 bg-zinc-50 px-2 py-0.5 text-[11px] text-zinc-700">
                  {c.plan}
                </span>
              </td>
              <td className="px-4 py-3 text-zinc-500">{c.active}</td>
              <td className="px-4 py-3 text-right font-mono font-semibold text-zinc-950">{c.mrr}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
