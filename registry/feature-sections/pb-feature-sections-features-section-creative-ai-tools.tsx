"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbFeatureSectionsFeaturesSectionCreativeAiToolsComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbFeatureSectionsFeaturesSectionCreativeAiToolsComponent({
  title = "Features Section - Creative AI Tools",
  label,
  accentColor,
  className,
}: PbFeatureSectionsFeaturesSectionCreativeAiToolsComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="feature-sections"
      styleKey="features-section-creative-ai-tools"
      index={17}
      accentColor={accentColor}
      className={className}
    />
  );
}
