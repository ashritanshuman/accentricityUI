"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbFeatureSectionsFeaturesSectionWithGradientBgComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbFeatureSectionsFeaturesSectionWithGradientBgComponent({
  title = "Features Section with Gradient BG",
  label,
  accentColor,
  className,
}: PbFeatureSectionsFeaturesSectionWithGradientBgComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="feature-sections"
      styleKey="features-section-with-gradient-bg"
      index={2}
      accentColor={accentColor}
      className={className}
    />
  );
}
