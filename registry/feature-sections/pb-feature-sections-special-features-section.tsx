"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbFeatureSectionsSpecialFeaturesSectionComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbFeatureSectionsSpecialFeaturesSectionComponent({
  title = "Special Features Section",
  label,
  accentColor,
  className,
}: PbFeatureSectionsSpecialFeaturesSectionComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="feature-sections"
      styleKey="special-features-section"
      index={16}
      accentColor={accentColor}
      className={className}
    />
  );
}
