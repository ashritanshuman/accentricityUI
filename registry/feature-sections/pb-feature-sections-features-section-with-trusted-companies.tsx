"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbFeatureSectionsFeaturesSectionWithTrustedCompaniesComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbFeatureSectionsFeaturesSectionWithTrustedCompaniesComponent({
  title = "Features Section with Trusted Companies",
  label,
  accentColor,
  className,
}: PbFeatureSectionsFeaturesSectionWithTrustedCompaniesComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="feature-sections"
      styleKey="features-section-with-trusted-companies"
      index={20}
      accentColor={accentColor}
      className={className}
    />
  );
}
