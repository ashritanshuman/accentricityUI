"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbHeroSectionMortgageLandingPageHeroSectionComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbHeroSectionMortgageLandingPageHeroSectionComponent({
  title = "Mortgage Landing Page Hero Section",
  label,
  accentColor,
  className,
}: PbHeroSectionMortgageLandingPageHeroSectionComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="hero-section"
      styleKey="mortgage-landing-page-hero-section"
      index={29}
      accentColor={accentColor}
      className={className}
    />
  );
}
