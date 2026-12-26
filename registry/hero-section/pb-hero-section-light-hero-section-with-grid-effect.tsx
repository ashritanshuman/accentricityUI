"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbHeroSectionLightHeroSectionWithGridEffectComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbHeroSectionLightHeroSectionWithGridEffectComponent({
  title = "Light Hero Section with Grid Effect",
  label,
  accentColor,
  className,
}: PbHeroSectionLightHeroSectionWithGridEffectComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="hero-section"
      styleKey="light-hero-section-with-grid-effect"
      index={10}
      accentColor={accentColor}
      className={className}
    />
  );
}
