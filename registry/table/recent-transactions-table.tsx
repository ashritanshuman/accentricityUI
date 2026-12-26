"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const TXS = [
  { id: "tx_1", desc: "Subscription payout", date: "Dec 20", amount: "+$1,240.00", credit: true },
  { id: "tx_2", desc: "Cloud build runner", date: "Dec 19", amount: "-$42.00", credit: false },
  { id: "tx_3", desc: "Enterprise license", date: "Dec 18", amount: "+$890.00", credit: true },
  { id: "tx_4", desc: "Domain renewal", date: "Dec 16", amount: "-$14.00", credit: false },
];

export function RecentTransactionsTable({ className }: { className?: string }) {
  const [page, setPage] = useState(0);
  const pageSize = 2;
  const maxPage = Math.ceil(TXS.length / pageSize) - 1;
  const rows = TXS.slice(page * pageSize, page * pageSize + pageSize);

  return (
    <div className={cn("w-full max-w-lg overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-xs", className)}>
      <div className="divide-y divide-zinc-100">
        {rows.map((tx) => (
          <div key={tx.id} className="flex items-center justify-between px-4 py-3 text-xs">
            <div>
              <p className="font-semibold text-zinc-950">{tx.desc}</p>
              <p className="text-[11px] text-zinc-500">{tx.date}</p>
            </div>
            <span className={cn("font-mono font-semibold", tx.credit ? "text-emerald-700" : "text-zinc-900")}>
              {tx.amount}
            </span>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between border-t border-zinc-100 bg-zinc-50 px-4 py-2 text-[11px] text-zinc-500">
        <span>Page {page + 1} of {maxPage + 1}</span>
        <div className="flex gap-1">
          <button type="button" disabled={page === 0} aria-label="Previous page" onClick={() => setPage((p) => p - 1)} className="rounded border border-zinc-200 bg-white p-1 disabled:opacity-40">
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
          <button type="button" disabled={page === maxPage} aria-label="Next page" onClick={() => setPage((p) => p + 1)} className="rounded border border-zinc-200 bg-white p-1 disabled:opacity-40">
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
