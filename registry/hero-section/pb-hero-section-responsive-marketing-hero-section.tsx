"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbHeroSectionResponsiveMarketingHeroSectionComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbHeroSectionResponsiveMarketingHeroSectionComponent({
  title = "Responsive Marketing Hero Section",
  label,
  accentColor,
  className,
}: PbHeroSectionResponsiveMarketingHeroSectionComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="hero-section"
      styleKey="responsive-marketing-hero-section"
      index={61}
      accentColor={accentColor}
      className={className}
    />
  );
}
