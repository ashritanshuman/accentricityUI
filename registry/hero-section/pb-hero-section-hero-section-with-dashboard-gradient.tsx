"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbHeroSectionHeroSectionWithDashboardGradientComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbHeroSectionHeroSectionWithDashboardGradientComponent({
  title = "Hero Section with Dashboard - Gradient",
  label,
  accentColor,
  className,
}: PbHeroSectionHeroSectionWithDashboardGradientComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="hero-section"
      styleKey="hero-section-with-dashboard-gradient"
      index={52}
      accentColor={accentColor}
      className={className}
    />
  );
}
