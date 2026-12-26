"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbHeroSectionHeroSectionWithModernInterfaceDashboardComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbHeroSectionHeroSectionWithModernInterfaceDashboardComponent({
  title = "Hero Section with Modern Interface & Dashboard",
  label,
  accentColor,
  className,
}: PbHeroSectionHeroSectionWithModernInterfaceDashboardComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="hero-section"
      styleKey="hero-section-with-modern-interface-dashboard"
      index={51}
      accentColor={accentColor}
      className={className}
    />
  );
}
