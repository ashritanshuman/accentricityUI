"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbHeroSectionModernSaasHeroSectionWithDashboardPreviewComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbHeroSectionModernSaasHeroSectionWithDashboardPreviewComponent({
  title = "Modern SaaS Hero Section With Dashboard Preview",
  label,
  accentColor,
  className,
}: PbHeroSectionModernSaasHeroSectionWithDashboardPreviewComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="hero-section"
      styleKey="modern-saas-hero-section-with-dashboard-preview"
      index={18}
      accentColor={accentColor}
      className={className}
    />
  );
}
