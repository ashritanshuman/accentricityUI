"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbFeatureSectionsModernAiPoweredCoreFeaturesGridComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbFeatureSectionsModernAiPoweredCoreFeaturesGridComponent({
  title = "Modern AI Powered Core Features Grid",
  label,
  accentColor,
  className,
}: PbFeatureSectionsModernAiPoweredCoreFeaturesGridComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="feature-sections"
      styleKey="modern-ai-powered-core-features-grid"
      index={7}
      accentColor={accentColor}
      className={className}
    />
  );
}
