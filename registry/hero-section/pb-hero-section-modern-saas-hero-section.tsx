"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbHeroSectionModernSaasHeroSectionComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbHeroSectionModernSaasHeroSectionComponent({
  title = "Modern SaaS Hero Section",
  label,
  accentColor,
  className,
}: PbHeroSectionModernSaasHeroSectionComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="hero-section"
      styleKey="modern-saas-hero-section"
      index={14}
      accentColor={accentColor}
      className={className}
    />
  );
}
