"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbHeroSectionSaasLandingPageHeroWithDashboardPreview2ComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbHeroSectionSaasLandingPageHeroWithDashboardPreview2Component({
  title = "SaaS Landing Page Hero With Dashboard Preview (Style 2)",
  label,
  accentColor,
  className,
}: PbHeroSectionSaasLandingPageHeroWithDashboardPreview2ComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="hero-section"
      styleKey="saas-landing-page-hero-with-dashboard-preview"
      index={48}
      accentColor={accentColor}
      className={className}
    />
  );
}
