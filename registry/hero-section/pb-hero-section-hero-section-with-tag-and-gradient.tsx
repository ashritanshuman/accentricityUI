"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbHeroSectionHeroSectionWithTagAndGradientComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbHeroSectionHeroSectionWithTagAndGradientComponent({
  title = "Hero Section with Tag and Gradient",
  label,
  accentColor,
  className,
}: PbHeroSectionHeroSectionWithTagAndGradientComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="hero-section"
      styleKey="hero-section-with-tag-and-gradient"
      index={1}
      accentColor={accentColor}
      className={className}
    />
  );
}
