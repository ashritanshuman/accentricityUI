"use client";

import React, { useMemo, useState } from "react";
import { ArrowUpDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface Order {
  id: string;
  date: string;
  status: "Delivered" | "Processing" | "Shipped";
  total: number;
}

const ORDERS: Order[] = [
  { id: "#4081", date: "2026-12-18", status: "Delivered", total: 148 },
  { id: "#4082", date: "2026-12-19", status: "Processing", total: 89 },
  { id: "#4083", date: "2026-12-20", status: "Shipped", total: 312 },
];

export function OrdersTable({ className }: { className?: string }) {
  const [sortBy, setSortBy] = useState<"date" | "total">("date");
  const [asc, setAsc] = useState(false);

  const sorted = useMemo(() => {
    return [...ORDERS].sort((a, b) => {
      const cmp = sortBy === "total" ? a.total - b.total : a.date.localeCompare(b.date);
      return asc ? cmp : -cmp;
    });
  }, [sortBy, asc]);

  const toggleSort = (col: "date" | "total") => {
    if (sortBy === col) setAsc((a) => !a);
    else {
      setSortBy(col);
      setAsc(true);
    }
  };

  return (
    <div className={cn("w-full max-w-2xl overflow-x-auto rounded-2xl border border-zinc-200 bg-white shadow-xs", className)}>
      <table className="w-full text-left text-xs">
        <thead className="border-b border-zinc-200 bg-zinc-50 text-zinc-500">
          <tr>
            <th className="px-4 py-3 font-medium">Order</th>
            <th className="px-4 py-3 font-medium">
              <button type="button" onClick={() => toggleSort("date")} className="inline-flex cursor-pointer items-center gap-1 hover:text-zinc-900">
                Date <ArrowUpDown className="h-3 w-3" />
              </button>
            </th>
            <th className="px-4 py-3 font-medium">Status</th>
            <th className="px-4 py-3 text-right font-medium">
              <button type="button" onClick={() => toggleSort("total")} className="inline-flex cursor-pointer items-center gap-1 hover:text-zinc-900">
                Total <ArrowUpDown className="h-3 w-3" />
              </button>
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-100">
          {sorted.map((o) => (
            <tr key={o.id} className="hover:bg-zinc-50/70">
              <td className="px-4 py-3 font-mono font-semibold text-zinc-950">{o.id}</td>
              <td className="px-4 py-3 font-mono text-zinc-500">{o.date}</td>
              <td className="px-4 py-3">
                <span className={cn(
                  "rounded-full px-2 py-0.5 text-[11px] font-medium",
                  o.status === "Delivered" ? "bg-emerald-50 text-emerald-700" : o.status === "Shipped" ? "bg-sky-50 text-sky-700" : "bg-amber-50 text-amber-700",
                )}>
                  {o.status}
                </span>
              </td>
              <td className="px-4 py-3 text-right font-mono font-semibold text-zinc-950">${o.total}.00</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
