"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbHeroSectionModernSaasHeroSectionWithNavigationComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbHeroSectionModernSaasHeroSectionWithNavigationComponent({
  title = "Modern SaaS Hero Section With Navigation",
  label,
  accentColor,
  className,
}: PbHeroSectionModernSaasHeroSectionWithNavigationComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="hero-section"
      styleKey="modern-saas-hero-section-with-navigation"
      index={2}
      accentColor={accentColor}
      className={className}
    />
  );
}
