"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbHeroSectionHeroSectionWithNavbarComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbHeroSectionHeroSectionWithNavbarComponent({
  title = "Hero Section with Navbar",
  label,
  accentColor,
  className,
}: PbHeroSectionHeroSectionWithNavbarComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="hero-section"
      styleKey="hero-section-with-navbar"
      index={32}
      accentColor={accentColor}
      className={className}
    />
  );
}
