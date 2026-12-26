"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbFeatureSectionsFeaturesSectionWithUsersComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbFeatureSectionsFeaturesSectionWithUsersComponent({
  title = "Features Section with Users",
  label,
  accentColor,
  className,
}: PbFeatureSectionsFeaturesSectionWithUsersComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="feature-sections"
      styleKey="features-section-with-users"
      index={1}
      accentColor={accentColor}
      className={className}
    />
  );
}
