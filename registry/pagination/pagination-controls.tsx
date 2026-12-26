"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface PaginationControlsProps {
  variant?: "classic" | "filled" | "square-outlined" | "compact";
  totalPages?: number;
  className?: string;
}

export function PaginationControls({
  variant = "classic",
  totalPages = 6,
  className,
}: PaginationControlsProps) {
  const [page, setPage] = useState(2);

  if (variant === "compact") {
    return (
      <nav aria-label="Pagination" className={cn("inline-flex items-center gap-3 rounded-xl border border-zinc-200 bg-white p-1.5 text-xs", className)}>
        <button
          type="button"
          disabled={page <= 1}
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          className="rounded-lg px-2.5 py-1 font-medium text-zinc-700 hover:bg-zinc-100 disabled:opacity-40"
        >
          Previous
        </button>
        <span className="font-mono text-zinc-600">
          Page <strong className="text-zinc-950">{page}</strong> of {totalPages}
        </span>
        <button
          type="button"
          disabled={page >= totalPages}
          onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          className="rounded-lg px-2.5 py-1 font-medium text-zinc-700 hover:bg-zinc-100 disabled:opacity-40"
        >
          Next
        </button>
      </nav>
    );
  }

  return (
    <nav aria-label="Pagination" className={cn("inline-flex items-center gap-1.5", className)}>
      <button
        type="button"
        aria-label="Previous page"
        disabled={page <= 1}
        onClick={() => setPage((p) => Math.max(1, p - 1))}
        className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50 disabled:opacity-40"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>

      {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => {
        const active = page === num;
        return (
          <button
            key={num}
            type="button"
            aria-current={active ? "page" : undefined}
            onClick={() => setPage(num)}
            className={cn(
              "flex h-9 w-9 items-center justify-center text-xs font-medium transition-colors",
              variant === "classic" && "rounded-full",
              variant === "square-outlined" && "rounded-md border",
              variant === "filled" && "rounded-xl",
              active
                ? variant === "square-outlined"
                  ? "border-zinc-950 bg-zinc-50 font-semibold text-zinc-950"
                  : "bg-zinc-950 text-white shadow-xs"
                : "border border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-100",
            )}
          >
            {num}
          </button>
        );
      })}

      <button
        type="button"
        aria-label="Next page"
        disabled={page >= totalPages}
        onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
        className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50 disabled:opacity-40"
      >
        <ChevronRight className="h-4 w-4" />
      </button>
    </nav>
  );
}
