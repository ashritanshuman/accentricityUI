"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbHeroSectionAiInputHeroSectionWithGradientComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbHeroSectionAiInputHeroSectionWithGradientComponent({
  title = "AI Input Hero Section with Gradient",
  label,
  accentColor,
  className,
}: PbHeroSectionAiInputHeroSectionWithGradientComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="hero-section"
      styleKey="ai-input-hero-section-with-gradient"
      index={44}
      accentColor={accentColor}
      className={className}
    />
  );
}
