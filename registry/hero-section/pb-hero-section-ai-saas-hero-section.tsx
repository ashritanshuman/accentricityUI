"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbHeroSectionAiSaasHeroSectionComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbHeroSectionAiSaasHeroSectionComponent({
  title = "AI SaaS Hero Section",
  label,
  accentColor,
  className,
}: PbHeroSectionAiSaasHeroSectionComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="hero-section"
      styleKey="ai-saas-hero-section"
      index={46}
      accentColor={accentColor}
      className={className}
    />
  );
}
