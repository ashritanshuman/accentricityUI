"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbHeroSectionHeroSectionWithGradientHeadingComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbHeroSectionHeroSectionWithGradientHeadingComponent({
  title = "Hero Section with Gradient Heading",
  label,
  accentColor,
  className,
}: PbHeroSectionHeroSectionWithGradientHeadingComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="hero-section"
      styleKey="hero-section-with-gradient-heading"
      index={60}
      accentColor={accentColor}
      className={className}
    />
  );
}
