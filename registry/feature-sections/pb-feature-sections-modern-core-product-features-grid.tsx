"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbFeatureSectionsModernCoreProductFeaturesGridComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbFeatureSectionsModernCoreProductFeaturesGridComponent({
  title = "Modern Core Product Features Grid",
  label,
  accentColor,
  className,
}: PbFeatureSectionsModernCoreProductFeaturesGridComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="feature-sections"
      styleKey="modern-core-product-features-grid"
      index={6}
      accentColor={accentColor}
      className={className}
    />
  );
}
