"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbFeatureSectionsFeaturesCardSectionDarkThemeComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbFeatureSectionsFeaturesCardSectionDarkThemeComponent({
  title = "Features Card Section Dark Theme",
  label,
  accentColor,
  className,
}: PbFeatureSectionsFeaturesCardSectionDarkThemeComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="feature-sections"
      styleKey="features-card-section-dark-theme"
      index={9}
      accentColor={accentColor}
      className={className}
    />
  );
}
