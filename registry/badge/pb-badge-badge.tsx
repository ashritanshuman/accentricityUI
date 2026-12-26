"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbBadgeBadgeComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbBadgeBadgeComponent({
  title = "Badge",
  label,
  accentColor,
  className,
}: PbBadgeBadgeComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="badge"
      styleKey="badge"
      index={19}
      accentColor={accentColor}
      className={className}
    />
  );
}
