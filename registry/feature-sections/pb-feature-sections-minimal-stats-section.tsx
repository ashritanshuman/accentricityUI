"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbFeatureSectionsMinimalStatsSectionComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbFeatureSectionsMinimalStatsSectionComponent({
  title = "Minimal Stats Section",
  label,
  accentColor,
  className,
}: PbFeatureSectionsMinimalStatsSectionComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="feature-sections"
      styleKey="minimal-stats-section"
      index={14}
      accentColor={accentColor}
      className={className}
    />
  );
}
