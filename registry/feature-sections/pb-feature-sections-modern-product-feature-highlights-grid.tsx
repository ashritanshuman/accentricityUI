"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbFeatureSectionsModernProductFeatureHighlightsGridComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbFeatureSectionsModernProductFeatureHighlightsGridComponent({
  title = "Modern Product Feature Highlights Grid",
  label,
  accentColor,
  className,
}: PbFeatureSectionsModernProductFeatureHighlightsGridComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="feature-sections"
      styleKey="modern-product-feature-highlights-grid"
      index={4}
      accentColor={accentColor}
      className={className}
    />
  );
}
