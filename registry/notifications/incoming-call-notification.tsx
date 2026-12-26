"use client";

import React, { useState } from "react";
import { Phone, PhoneOff, Video } from "lucide-react";
import { cn } from "@/lib/utils";

export interface IncomingCallNotificationProps {
  callerName?: string;
  callType?: string;
  className?: string;
}

export function IncomingCallNotification({
  callerName = "Sora Takahashi",
  callType = "Video Call",
  className,
}: IncomingCallNotificationProps) {
  const [state, setState] = useState<"ringing" | "accepted" | "declined">("ringing");

  return (
    <div
      className={cn(
        "flex w-full max-w-sm items-center justify-between gap-3 rounded-2xl border border-zinc-800 bg-zinc-950 p-3.5 text-white shadow-lg",
        className,
      )}
    >
      <div className="flex min-w-0 items-center gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-teal-400 to-emerald-600 font-semibold text-white">
          ST
        </div>
        <div className="min-w-0">
          <p className="flex items-center gap-1 text-[11px] text-zinc-400">
            <Video className="h-3 w-3" />
            {state === "ringing" ? callType : state === "accepted" ? "Connected" : "Call declined"}
          </p>
          <p className="truncate text-sm font-semibold">{callerName}</p>
        </div>
      </div>

      {state === "ringing" ? (
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            aria-label="Decline call"
            onClick={() => setState("declined")}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-red-500 text-white hover:bg-red-600"
          >
            <PhoneOff className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Accept call"
            onClick={() => setState("accepted")}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-emerald-500 text-white hover:bg-emerald-600"
          >
            <Phone className="h-4 w-4" />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setState("ringing")}
          className="rounded-lg border border-zinc-700 px-2.5 py-1 text-xs text-zinc-300 hover:bg-zinc-800"
        >
          Reset
        </button>
      )}
    </div>
  );
}
