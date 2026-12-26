"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbHeroSectionModernHeroSectionWithFeatureCardsComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbHeroSectionModernHeroSectionWithFeatureCardsComponent({
  title = "Modern Hero Section With Feature Cards",
  label,
  accentColor,
  className,
}: PbHeroSectionModernHeroSectionWithFeatureCardsComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="hero-section"
      styleKey="modern-hero-section-with-feature-cards"
      index={45}
      accentColor={accentColor}
      className={className}
    />
  );
}
