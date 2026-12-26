"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbHeroSectionHeroSectionWithBannerComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbHeroSectionHeroSectionWithBannerComponent({
  title = "Hero Section with Banner",
  label,
  accentColor,
  className,
}: PbHeroSectionHeroSectionWithBannerComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="hero-section"
      styleKey="hero-section-with-banner"
      index={5}
      accentColor={accentColor}
      className={className}
    />
  );
}
