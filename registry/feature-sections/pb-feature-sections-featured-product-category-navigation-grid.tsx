"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbFeatureSectionsFeaturedProductCategoryNavigationGridComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbFeatureSectionsFeaturedProductCategoryNavigationGridComponent({
  title = "Featured Product Category Navigation Grid",
  label,
  accentColor,
  className,
}: PbFeatureSectionsFeaturedProductCategoryNavigationGridComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="feature-sections"
      styleKey="featured-product-category-navigation-grid"
      index={11}
      accentColor={accentColor}
      className={className}
    />
  );
}
