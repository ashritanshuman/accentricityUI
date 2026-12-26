"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbBadgeSimpleBadgeComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbBadgeSimpleBadgeComponent({
  title = "Simple Badge",
  label,
  accentColor,
  className,
}: PbBadgeSimpleBadgeComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="badge"
      styleKey="simple-badge"
      index={15}
      accentColor={accentColor}
      className={className}
    />
  );
}
