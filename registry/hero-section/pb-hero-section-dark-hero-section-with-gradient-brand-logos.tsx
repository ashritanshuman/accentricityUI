"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbHeroSectionDarkHeroSectionWithGradientBrandLogosComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbHeroSectionDarkHeroSectionWithGradientBrandLogosComponent({
  title = "Dark Hero Section with Gradient - Brand Logos",
  label,
  accentColor,
  className,
}: PbHeroSectionDarkHeroSectionWithGradientBrandLogosComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="hero-section"
      styleKey="dark-hero-section-with-gradient-brand-logos"
      index={19}
      accentColor={accentColor}
      className={className}
    />
  );
}
