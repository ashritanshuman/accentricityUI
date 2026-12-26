"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbHeroSectionHeroSectionWithGridGradientEffectComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbHeroSectionHeroSectionWithGridGradientEffectComponent({
  title = "Hero Section with Grid & Gradient Effect",
  label,
  accentColor,
  className,
}: PbHeroSectionHeroSectionWithGridGradientEffectComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="hero-section"
      styleKey="hero-section-with-grid-gradient-effect"
      index={42}
      accentColor={accentColor}
      className={className}
    />
  );
}
