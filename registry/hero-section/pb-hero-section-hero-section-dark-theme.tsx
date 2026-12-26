"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbHeroSectionHeroSectionDarkThemeComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbHeroSectionHeroSectionDarkThemeComponent({
  title = "Hero Section Dark Theme",
  label,
  accentColor,
  className,
}: PbHeroSectionHeroSectionDarkThemeComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="hero-section"
      styleKey="hero-section-dark-theme"
      index={13}
      accentColor={accentColor}
      className={className}
    />
  );
}
