"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbHeroSectionModernSaasHeroSectionWithGradientComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbHeroSectionModernSaasHeroSectionWithGradientComponent({
  title = "Modern SaaS Hero Section With Gradient",
  label,
  accentColor,
  className,
}: PbHeroSectionModernSaasHeroSectionWithGradientComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="hero-section"
      styleKey="modern-saas-hero-section-with-gradient"
      index={17}
      accentColor={accentColor}
      className={className}
    />
  );
}
