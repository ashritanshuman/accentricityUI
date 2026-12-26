"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbHeroSectionHeroSectionOrbitalGradientAiHeroComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbHeroSectionHeroSectionOrbitalGradientAiHeroComponent({
  title = "Hero Section - Orbital Gradient AI Hero",
  label,
  accentColor,
  className,
}: PbHeroSectionHeroSectionOrbitalGradientAiHeroComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="hero-section"
      styleKey="hero-section-orbital-gradient-ai-hero"
      index={34}
      accentColor={accentColor}
      className={className}
    />
  );
}
