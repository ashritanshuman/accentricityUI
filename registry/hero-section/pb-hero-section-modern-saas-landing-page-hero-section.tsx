"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbHeroSectionModernSaasLandingPageHeroSectionComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbHeroSectionModernSaasLandingPageHeroSectionComponent({
  title = "Modern SaaS Landing Page Hero Section",
  label,
  accentColor,
  className,
}: PbHeroSectionModernSaasLandingPageHeroSectionComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="hero-section"
      styleKey="modern-saas-landing-page-hero-section"
      index={56}
      accentColor={accentColor}
      className={className}
    />
  );
}
