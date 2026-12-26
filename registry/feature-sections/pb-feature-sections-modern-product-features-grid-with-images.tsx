"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbFeatureSectionsModernProductFeaturesGridWithImagesComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbFeatureSectionsModernProductFeaturesGridWithImagesComponent({
  title = "Modern Product Features Grid With Images",
  label,
  accentColor,
  className,
}: PbFeatureSectionsModernProductFeaturesGridWithImagesComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="feature-sections"
      styleKey="modern-product-features-grid-with-images"
      index={13}
      accentColor={accentColor}
      className={className}
    />
  );
}
