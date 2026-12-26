"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbFeatureSectionsFeaturesSectionWithImageCardComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbFeatureSectionsFeaturesSectionWithImageCardComponent({
  title = "Features Section with Image Card",
  label,
  accentColor,
  className,
}: PbFeatureSectionsFeaturesSectionWithImageCardComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="feature-sections"
      styleKey="features-section-with-image-card"
      index={8}
      accentColor={accentColor}
      className={className}
    />
  );
}
