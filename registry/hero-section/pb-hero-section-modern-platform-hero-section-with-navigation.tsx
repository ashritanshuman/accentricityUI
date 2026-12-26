"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbHeroSectionModernPlatformHeroSectionWithNavigationComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbHeroSectionModernPlatformHeroSectionWithNavigationComponent({
  title = "Modern Platform Hero Section With Navigation",
  label,
  accentColor,
  className,
}: PbHeroSectionModernPlatformHeroSectionWithNavigationComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="hero-section"
      styleKey="modern-platform-hero-section-with-navigation"
      index={57}
      accentColor={accentColor}
      className={className}
    />
  );
}
