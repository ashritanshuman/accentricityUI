"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbFeatureSectionsFeaturesSectionWithInteractiveLayoutComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbFeatureSectionsFeaturesSectionWithInteractiveLayoutComponent({
  title = "Features Section with Interactive Layout",
  label,
  accentColor,
  className,
}: PbFeatureSectionsFeaturesSectionWithInteractiveLayoutComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="feature-sections"
      styleKey="features-section-with-interactive-layout"
      index={19}
      accentColor={accentColor}
      className={className}
    />
  );
}
