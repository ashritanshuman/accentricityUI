"use client";

import React from "react";
import { PackageCheck } from "lucide-react";
import { cn } from "@/lib/utils";

export interface DeliveryNotificationProps {
  status?: string;
  eta?: string;
  orderId?: string;
  className?: string;
}

export function DeliveryNotification({
  status = "Out for delivery",
  eta = "Arriving by 4:30 PM",
  orderId = "#ORD-9482",
  className,
}: DeliveryNotificationProps) {
  return (
    <div
      className={cn(
        "flex w-full max-w-sm items-center gap-3 rounded-2xl border border-zinc-200 bg-white p-3.5 shadow-xs",
        className,
      )}
    >
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
        <PackageCheck className="h-5 w-5" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between text-[11px] text-zinc-500">
          <span className="font-medium text-amber-700">{status}</span>
          <span className="font-mono">{orderId}</span>
        </div>
        <p className="mt-0.5 truncate text-sm font-semibold text-zinc-950">{eta}</p>
      </div>
    </div>
  );
}
