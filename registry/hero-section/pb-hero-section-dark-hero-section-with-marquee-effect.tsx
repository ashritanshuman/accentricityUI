"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbHeroSectionDarkHeroSectionWithMarqueeEffectComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbHeroSectionDarkHeroSectionWithMarqueeEffectComponent({
  title = "Dark Hero Section with Marquee Effect",
  label,
  accentColor,
  className,
}: PbHeroSectionDarkHeroSectionWithMarqueeEffectComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="hero-section"
      styleKey="dark-hero-section-with-marquee-effect"
      index={26}
      accentColor={accentColor}
      className={className}
    />
  );
}
