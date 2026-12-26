"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbFeatureSectionsCardComponentFeaturesSectionComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbFeatureSectionsCardComponentFeaturesSectionComponent({
  title = "Card Component Features Section",
  label,
  accentColor,
  className,
}: PbFeatureSectionsCardComponentFeaturesSectionComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="feature-sections"
      styleKey="card-component-features-section"
      index={5}
      accentColor={accentColor}
      className={className}
    />
  );
}
