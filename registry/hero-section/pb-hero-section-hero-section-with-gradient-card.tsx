"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbHeroSectionHeroSectionWithGradientCardComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbHeroSectionHeroSectionWithGradientCardComponent({
  title = "Hero Section with Gradient Card",
  label,
  accentColor,
  className,
}: PbHeroSectionHeroSectionWithGradientCardComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="hero-section"
      styleKey="hero-section-with-gradient-card"
      index={20}
      accentColor={accentColor}
      className={className}
    />
  );
}
