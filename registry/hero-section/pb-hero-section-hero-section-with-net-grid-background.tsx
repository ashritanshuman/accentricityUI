"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbHeroSectionHeroSectionWithNetGridBackgroundComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbHeroSectionHeroSectionWithNetGridBackgroundComponent({
  title = "Hero Section with Net Grid Background",
  label,
  accentColor,
  className,
}: PbHeroSectionHeroSectionWithNetGridBackgroundComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="hero-section"
      styleKey="hero-section-with-net-grid-background"
      index={31}
      accentColor={accentColor}
      className={className}
    />
  );
}
