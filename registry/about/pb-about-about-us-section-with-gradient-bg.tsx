"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbAboutAboutUsSectionWithGradientBgComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbAboutAboutUsSectionWithGradientBgComponent({
  title = "About Us Section with Gradient BG",
  label,
  accentColor,
  className,
}: PbAboutAboutUsSectionWithGradientBgComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="about"
      styleKey="about-us-section-with-gradient-bg"
      index={5}
      accentColor={accentColor}
      className={className}
    />
  );
}
