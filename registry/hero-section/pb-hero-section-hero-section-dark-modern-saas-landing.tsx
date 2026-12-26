"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbHeroSectionHeroSectionDarkModernSaasLandingComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbHeroSectionHeroSectionDarkModernSaasLandingComponent({
  title = "Hero Section - Dark Modern SaaS Landing",
  label,
  accentColor,
  className,
}: PbHeroSectionHeroSectionDarkModernSaasLandingComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="hero-section"
      styleKey="hero-section-dark-modern-saas-landing"
      index={50}
      accentColor={accentColor}
      className={className}
    />
  );
}
