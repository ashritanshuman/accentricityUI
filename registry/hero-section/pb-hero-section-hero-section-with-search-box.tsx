"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbHeroSectionHeroSectionWithSearchBoxComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbHeroSectionHeroSectionWithSearchBoxComponent({
  title = "Hero Section With Search Box",
  label,
  accentColor,
  className,
}: PbHeroSectionHeroSectionWithSearchBoxComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="hero-section"
      styleKey="hero-section-with-search-box"
      index={55}
      accentColor={accentColor}
      className={className}
    />
  );
}
