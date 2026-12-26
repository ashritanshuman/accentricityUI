"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbHeroSectionHeroSectionWithShowcaseImageComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbHeroSectionHeroSectionWithShowcaseImageComponent({
  title = "Hero Section with Showcase Image",
  label,
  accentColor,
  className,
}: PbHeroSectionHeroSectionWithShowcaseImageComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="hero-section"
      styleKey="hero-section-with-showcase-image"
      index={43}
      accentColor={accentColor}
      className={className}
    />
  );
}
