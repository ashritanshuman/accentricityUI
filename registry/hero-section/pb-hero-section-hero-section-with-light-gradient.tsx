"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbHeroSectionHeroSectionWithLightGradientComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbHeroSectionHeroSectionWithLightGradientComponent({
  title = "Hero Section with Light Gradient",
  label,
  accentColor,
  className,
}: PbHeroSectionHeroSectionWithLightGradientComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="hero-section"
      styleKey="hero-section-with-light-gradient"
      index={23}
      accentColor={accentColor}
      className={className}
    />
  );
}
