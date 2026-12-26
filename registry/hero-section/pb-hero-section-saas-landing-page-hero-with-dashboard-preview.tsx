"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbHeroSectionSaasLandingPageHeroWithDashboardPreviewComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbHeroSectionSaasLandingPageHeroWithDashboardPreviewComponent({
  title = "SaaS Landing Page Hero With Dashboard Preview",
  label,
  accentColor,
  className,
}: PbHeroSectionSaasLandingPageHeroWithDashboardPreviewComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="hero-section"
      styleKey="saas-landing-page-hero-with-dashboard-preview"
      index={41}
      accentColor={accentColor}
      className={className}
    />
  );
}
