"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbBadgeGradientTextBadgeComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbBadgeGradientTextBadgeComponent({
  title = "Gradient Text Badge",
  label,
  accentColor,
  className,
}: PbBadgeGradientTextBadgeComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="badge"
      styleKey="gradient-text-badge"
      index={17}
      accentColor={accentColor}
      className={className}
    />
  );
}
