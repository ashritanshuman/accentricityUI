"use client";

import React, { useState } from "react";
import { AlertCircle, Archive, CheckCircle2, Info, RotateCcw, TriangleAlert, X } from "lucide-react";
import { cn } from "@/lib/utils";

export type StatusAlertVariant =
  | "success-light"
  | "success-fill"
  | "error-light"
  | "error-white"
  | "warning"
  | "archived";

export interface StatusAlertProps {
  variant?: StatusAlertVariant;
  title?: string;
  description?: string;
  dismissible?: boolean;
  className?: string;
}

const VARIANT_CONFIG: Record<
  StatusAlertVariant,
  {
    wrapper: string;
    icon: React.ComponentType<{ className?: string }>;
    iconClass: string;
    defaultTitle: string;
    defaultDesc: string;
    role: "alert" | "status";
  }
> = {
  "success-light": {
    wrapper: "border-emerald-200 bg-emerald-50 text-emerald-950",
    icon: CheckCircle2,
    iconClass: "text-emerald-600",
    defaultTitle: "Changes deployed cleanly",
    defaultDesc: "Your production bundle verified all edge routes with zero warnings.",
    role: "status",
  },
  "success-fill": {
    wrapper: "border-emerald-700 bg-emerald-600 text-white shadow-sm",
    icon: CheckCircle2,
    iconClass: "text-emerald-100",
    defaultTitle: "Payment confirmed",
    defaultDesc: "Receipt #INV-4092 has been sent to your billing inbox.",
    role: "status",
  },
  "error-light": {
    wrapper: "border-rose-200 bg-rose-50 text-rose-950",
    icon: AlertCircle,
    iconClass: "text-rose-600",
    defaultTitle: "Build validation failed",
    defaultDesc: "Check environment secrets before retrying the release workflow.",
    role: "alert",
  },
  "error-white": {
    wrapper: "border-zinc-200 border-l-4 border-l-rose-600 bg-white text-zinc-900 shadow-xs",
    icon: AlertCircle,
    iconClass: "text-rose-600",
    defaultTitle: "Session expired",
    defaultDesc: "Re-authenticate your workspace token to continue editing.",
    role: "alert",
  },
  warning: {
    wrapper: "border-amber-200 bg-amber-50 text-amber-950",
    icon: TriangleAlert,
    iconClass: "text-amber-600",
    defaultTitle: "API rate limit approaching",
    defaultDesc: "You have consumed 88% of this month's webhook quota.",
    role: "status",
  },
  archived: {
    wrapper: "border-zinc-200 bg-zinc-100/90 text-zinc-900",
    icon: Archive,
    iconClass: "text-zinc-600",
    defaultTitle: "Discussion thread archived",
    defaultDesc: "Resolved maintainers can reopen this thread from repository settings.",
    role: "status",
  },
};

export function StatusAlert({
  variant = "success-light",
  title,
  description,
  dismissible = true,
  className,
}: StatusAlertProps) {
  const [dismissed, setDismissed] = useState(false);
  const cfg = VARIANT_CONFIG[variant] ?? VARIANT_CONFIG["success-light"];
  const Icon = cfg.icon ?? Info;

  if (dismissed) {
    return (
      <button
        type="button"
        onClick={() => setDismissed(false)}
        className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-50"
      >
        <RotateCcw className="h-3.5 w-3.5" />
        Restore alert
      </button>
    );
  }

  return (
    <div
      role={cfg.role}
      className={cn(
        "flex w-full max-w-lg items-start justify-between gap-3 rounded-xl border p-4 transition-all",
        cfg.wrapper,
        className,
      )}
    >
      <div className="flex items-start gap-3">
        <Icon className={cn("mt-0.5 h-5 w-5 shrink-0", cfg.iconClass)} aria-hidden="true" />
        <div className="space-y-0.5">
          <p className="text-sm font-semibold">{title || cfg.defaultTitle}</p>
          <p className="text-xs opacity-85">{description || cfg.defaultDesc}</p>
        </div>
      </div>
      {dismissible && (
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss alert"
          className="rounded-md p-1 opacity-70 transition-opacity hover:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
