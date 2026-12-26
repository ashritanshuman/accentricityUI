"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbFeatureSectionsFeaturesSectionWithTeamComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbFeatureSectionsFeaturesSectionWithTeamComponent({
  title = "Features Section with Team",
  label,
  accentColor,
  className,
}: PbFeatureSectionsFeaturesSectionWithTeamComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="feature-sections"
      styleKey="features-section-with-team"
      index={3}
      accentColor={accentColor}
      className={className}
    />
  );
}
