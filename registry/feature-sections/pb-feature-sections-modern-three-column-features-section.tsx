"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbFeatureSectionsModernThreeColumnFeaturesSectionComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbFeatureSectionsModernThreeColumnFeaturesSectionComponent({
  title = "Modern Three Column Features Section",
  label,
  accentColor,
  className,
}: PbFeatureSectionsModernThreeColumnFeaturesSectionComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="feature-sections"
      styleKey="modern-three-column-features-section"
      index={12}
      accentColor={accentColor}
      className={className}
    />
  );
}
