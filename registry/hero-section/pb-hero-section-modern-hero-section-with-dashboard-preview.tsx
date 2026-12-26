"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbHeroSectionModernHeroSectionWithDashboardPreviewComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbHeroSectionModernHeroSectionWithDashboardPreviewComponent({
  title = "Modern Hero Section with Dashboard Preview",
  label,
  accentColor,
  className,
}: PbHeroSectionModernHeroSectionWithDashboardPreviewComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="hero-section"
      styleKey="modern-hero-section-with-dashboard-preview"
      index={22}
      accentColor={accentColor}
      className={className}
    />
  );
}
