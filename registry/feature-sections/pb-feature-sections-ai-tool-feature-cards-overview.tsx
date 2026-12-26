"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbFeatureSectionsAiToolFeatureCardsOverviewComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbFeatureSectionsAiToolFeatureCardsOverviewComponent({
  title = "AI Tool Feature Cards Overview",
  label,
  accentColor,
  className,
}: PbFeatureSectionsAiToolFeatureCardsOverviewComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="feature-sections"
      styleKey="ai-tool-feature-cards-overview"
      index={18}
      accentColor={accentColor}
      className={className}
    />
  );
}
