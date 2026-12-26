"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbHeroSectionAiHeroSectionDarkThemeComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbHeroSectionAiHeroSectionDarkThemeComponent({
  title = "AI Hero Section Dark theme",
  label,
  accentColor,
  className,
}: PbHeroSectionAiHeroSectionDarkThemeComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="hero-section"
      styleKey="ai-hero-section-dark-theme"
      index={4}
      accentColor={accentColor}
      className={className}
    />
  );
}
