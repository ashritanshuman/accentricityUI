"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbFeatureSectionsCoreFeaturesShowcaseWithStatisticsComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbFeatureSectionsCoreFeaturesShowcaseWithStatisticsComponent({
  title = "Core Features Showcase with Statistics",
  label,
  accentColor,
  className,
}: PbFeatureSectionsCoreFeaturesShowcaseWithStatisticsComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="feature-sections"
      styleKey="core-features-showcase-with-statistics"
      index={15}
      accentColor={accentColor}
      className={className}
    />
  );
}
