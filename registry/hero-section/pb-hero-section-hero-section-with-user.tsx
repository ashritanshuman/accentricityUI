"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbHeroSectionHeroSectionWithUserComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbHeroSectionHeroSectionWithUserComponent({
  title = "Hero Section with User",
  label,
  accentColor,
  className,
}: PbHeroSectionHeroSectionWithUserComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="hero-section"
      styleKey="hero-section-with-user"
      index={21}
      accentColor={accentColor}
      className={className}
    />
  );
}
