"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbFeatureSectionsBentoFeatureShowcaseComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbFeatureSectionsBentoFeatureShowcaseComponent({
  title = "Bento Feature Showcase",
  label,
  accentColor,
  className,
}: PbFeatureSectionsBentoFeatureShowcaseComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="feature-sections"
      styleKey="bento-feature-showcase"
      index={10}
      accentColor={accentColor}
      className={className}
    />
  );
}
