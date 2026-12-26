"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbBadgeInfoStatusBadgeComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbBadgeInfoStatusBadgeComponent({
  title = "Info Status Badge",
  label,
  accentColor,
  className,
}: PbBadgeInfoStatusBadgeComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="badge"
      styleKey="info-status-badge"
      index={12}
      accentColor={accentColor}
      className={className}
    />
  );
}
