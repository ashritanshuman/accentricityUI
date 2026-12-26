"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbBadgeErrorAlertBadgeComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbBadgeErrorAlertBadgeComponent({
  title = "Error Alert Badge",
  label,
  accentColor,
  className,
}: PbBadgeErrorAlertBadgeComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="badge"
      styleKey="error-alert-badge"
      index={5}
      accentColor={accentColor}
      className={className}
    />
  );
}
