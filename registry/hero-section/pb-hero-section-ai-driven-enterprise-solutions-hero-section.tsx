"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbHeroSectionAiDrivenEnterpriseSolutionsHeroSectionComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbHeroSectionAiDrivenEnterpriseSolutionsHeroSectionComponent({
  title = "AI Driven Enterprise Solutions Hero Section",
  label,
  accentColor,
  className,
}: PbHeroSectionAiDrivenEnterpriseSolutionsHeroSectionComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="hero-section"
      styleKey="ai-driven-enterprise-solutions-hero-section"
      index={40}
      accentColor={accentColor}
      className={className}
    />
  );
}
