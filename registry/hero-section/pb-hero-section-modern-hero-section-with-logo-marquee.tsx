"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbHeroSectionModernHeroSectionWithLogoMarqueeComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbHeroSectionModernHeroSectionWithLogoMarqueeComponent({
  title = "Modern Hero Section With Logo Marquee",
  label,
  accentColor,
  className,
}: PbHeroSectionModernHeroSectionWithLogoMarqueeComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="hero-section"
      styleKey="modern-hero-section-with-logo-marquee"
      index={15}
      accentColor={accentColor}
      className={className}
    />
  );
}
