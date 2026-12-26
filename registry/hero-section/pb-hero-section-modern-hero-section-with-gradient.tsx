"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbHeroSectionModernHeroSectionWithGradientComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbHeroSectionModernHeroSectionWithGradientComponent({
  title = "Modern Hero Section with Gradient",
  label,
  accentColor,
  className,
}: PbHeroSectionModernHeroSectionWithGradientComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="hero-section"
      styleKey="modern-hero-section-with-gradient"
      index={53}
      accentColor={accentColor}
      className={className}
    />
  );
}
