"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbHeroSectionHeroSectionWithTrustedBrandComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbHeroSectionHeroSectionWithTrustedBrandComponent({
  title = "Hero Section with Trusted Brand",
  label,
  accentColor,
  className,
}: PbHeroSectionHeroSectionWithTrustedBrandComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="hero-section"
      styleKey="hero-section-with-trusted-brand"
      index={35}
      accentColor={accentColor}
      className={className}
    />
  );
}
