"use client";

import React from "react";
import { DollarSign } from "lucide-react";
import { cn } from "@/lib/utils";

export interface PaymentNotificationProps {
  amount?: string;
  sender?: string;
  className?: string;
}

export function PaymentNotification({
  amount = "$240.00",
  sender = "Nora Patel",
  className,
}: PaymentNotificationProps) {
  return (
    <div
      className={cn(
        "flex w-full max-w-sm items-center gap-3 rounded-2xl border border-zinc-200 bg-white p-3.5 shadow-xs",
        className,
      )}
    >
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white">
        <DollarSign className="h-5 w-5" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between text-[11px] text-zinc-500">
          <span className="font-semibold text-emerald-700">Payment Received</span>
          <span>Just now</span>
        </div>
        <p className="mt-0.5 text-sm font-semibold text-zinc-950">
          {amount} <span className="font-normal text-zinc-600">from {sender}</span>
        </p>
      </div>
    </div>
  );
}
