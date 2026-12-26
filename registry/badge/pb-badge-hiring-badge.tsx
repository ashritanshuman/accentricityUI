"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbBadgeHiringBadgeComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbBadgeHiringBadgeComponent({
  title = "Hiring Badge",
  label,
  accentColor,
  className,
}: PbBadgeHiringBadgeComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="badge"
      styleKey="hiring-badge"
      index={9}
      accentColor={accentColor}
      className={className}
    />
  );
}
