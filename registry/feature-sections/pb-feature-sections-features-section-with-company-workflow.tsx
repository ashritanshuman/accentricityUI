"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbFeatureSectionsFeaturesSectionWithCompanyWorkflowComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbFeatureSectionsFeaturesSectionWithCompanyWorkflowComponent({
  title = "Features Section with Company Workflow",
  label,
  accentColor,
  className,
}: PbFeatureSectionsFeaturesSectionWithCompanyWorkflowComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="feature-sections"
      styleKey="features-section-with-company-workflow"
      index={21}
      accentColor={accentColor}
      className={className}
    />
  );
}
