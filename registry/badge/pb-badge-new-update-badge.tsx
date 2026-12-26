"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbBadgeNewUpdateBadgeComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbBadgeNewUpdateBadgeComponent({
  title = "New Update Badge",
  label,
  accentColor,
  className,
}: PbBadgeNewUpdateBadgeComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="badge"
      styleKey="new-update-badge"
      index={18}
      accentColor={accentColor}
      className={className}
    />
  );
}
