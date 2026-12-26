"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbAboutAboutUsSectionWithGridBorderComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbAboutAboutUsSectionWithGridBorderComponent({
  title = "About Us Section with Grid Border",
  label,
  accentColor,
  className,
}: PbAboutAboutUsSectionWithGridBorderComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="about"
      styleKey="about-us-section-with-grid-border"
      index={2}
      accentColor={accentColor}
      className={className}
    />
  );
}
