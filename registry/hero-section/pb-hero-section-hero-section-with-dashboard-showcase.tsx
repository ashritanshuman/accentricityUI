"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbHeroSectionHeroSectionWithDashboardShowcaseComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbHeroSectionHeroSectionWithDashboardShowcaseComponent({
  title = "Hero Section with Dashboard Showcase",
  label,
  accentColor,
  className,
}: PbHeroSectionHeroSectionWithDashboardShowcaseComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="hero-section"
      styleKey="hero-section-with-dashboard-showcase"
      index={37}
      accentColor={accentColor}
      className={className}
    />
  );
}
