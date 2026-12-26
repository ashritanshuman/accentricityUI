"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbHeroSectionHeroSectionWithNoiseBgComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbHeroSectionHeroSectionWithNoiseBgComponent({
  title = "Hero Section with Noise BG",
  label,
  accentColor,
  className,
}: PbHeroSectionHeroSectionWithNoiseBgComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="hero-section"
      styleKey="hero-section-with-noise-bg"
      index={11}
      accentColor={accentColor}
      className={className}
    />
  );
}
