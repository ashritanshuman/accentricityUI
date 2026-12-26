"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbAboutAboutUsSectionGridLayoutComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbAboutAboutUsSectionGridLayoutComponent({
  title = "About Us Section Grid Layout",
  label,
  accentColor,
  className,
}: PbAboutAboutUsSectionGridLayoutComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="about"
      styleKey="about-us-section-grid-layout"
      index={3}
      accentColor={accentColor}
      className={className}
    />
  );
}
