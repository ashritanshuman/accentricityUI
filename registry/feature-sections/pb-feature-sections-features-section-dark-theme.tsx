"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbFeatureSectionsFeaturesSectionDarkThemeComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbFeatureSectionsFeaturesSectionDarkThemeComponent({
  title = "Features Section Dark Theme",
  label,
  accentColor,
  className,
}: PbFeatureSectionsFeaturesSectionDarkThemeComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="feature-sections"
      styleKey="features-section-dark-theme"
      index={22}
      accentColor={accentColor}
      className={className}
    />
  );
}
