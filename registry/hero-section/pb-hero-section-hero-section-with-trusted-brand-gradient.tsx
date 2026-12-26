"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbHeroSectionHeroSectionWithTrustedBrandGradientComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbHeroSectionHeroSectionWithTrustedBrandGradientComponent({
  title = "Hero Section with Trusted brand - Gradient",
  label,
  accentColor,
  className,
}: PbHeroSectionHeroSectionWithTrustedBrandGradientComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="hero-section"
      styleKey="hero-section-with-trusted-brand-gradient"
      index={27}
      accentColor={accentColor}
      className={className}
    />
  );
}
