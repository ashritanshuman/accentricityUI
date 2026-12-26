"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbFeatureSectionsModernProductCoreFeaturesSectionComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbFeatureSectionsModernProductCoreFeaturesSectionComponent({
  title = "Modern Product Core Features Section",
  label,
  accentColor,
  className,
}: PbFeatureSectionsModernProductCoreFeaturesSectionComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="feature-sections"
      styleKey="modern-product-core-features-section"
      index={23}
      accentColor={accentColor}
      className={className}
    />
  );
}
