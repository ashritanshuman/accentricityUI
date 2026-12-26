"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbHeroSectionHeroSectionLightThemeComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbHeroSectionHeroSectionLightThemeComponent({
  title = "Hero Section Light Theme",
  label,
  accentColor,
  className,
}: PbHeroSectionHeroSectionLightThemeComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="hero-section"
      styleKey="hero-section-light-theme"
      index={3}
      accentColor={accentColor}
      className={className}
    />
  );
}
