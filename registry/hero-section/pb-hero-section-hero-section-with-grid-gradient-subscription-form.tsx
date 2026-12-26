"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbHeroSectionHeroSectionWithGridGradientSubscriptionFormComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbHeroSectionHeroSectionWithGridGradientSubscriptionFormComponent({
  title = "Hero Section with Grid gradient - Subscription Form",
  label,
  accentColor,
  className,
}: PbHeroSectionHeroSectionWithGridGradientSubscriptionFormComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="hero-section"
      styleKey="hero-section-with-grid-gradient-subscription-form"
      index={12}
      accentColor={accentColor}
      className={className}
    />
  );
}
