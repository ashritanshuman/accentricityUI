"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbHeroSectionHeroSectionWithNewsletterComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbHeroSectionHeroSectionWithNewsletterComponent({
  title = "Hero Section with Newsletter",
  label,
  accentColor,
  className,
}: PbHeroSectionHeroSectionWithNewsletterComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="hero-section"
      styleKey="hero-section-with-newsletter"
      index={33}
      accentColor={accentColor}
      className={className}
    />
  );
}
