"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbHeroSectionHeroSectionWithRoundedNavbarComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbHeroSectionHeroSectionWithRoundedNavbarComponent({
  title = "Hero Section with Rounded Navbar",
  label,
  accentColor,
  className,
}: PbHeroSectionHeroSectionWithRoundedNavbarComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="hero-section"
      styleKey="hero-section-with-rounded-navbar"
      index={36}
      accentColor={accentColor}
      className={className}
    />
  );
}
