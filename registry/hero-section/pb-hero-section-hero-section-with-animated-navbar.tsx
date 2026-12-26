"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbHeroSectionHeroSectionWithAnimatedNavbarComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbHeroSectionHeroSectionWithAnimatedNavbarComponent({
  title = "Hero Section with Animated Navbar",
  label,
  accentColor,
  className,
}: PbHeroSectionHeroSectionWithAnimatedNavbarComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="hero-section"
      styleKey="hero-section-with-animated-navbar"
      index={9}
      accentColor={accentColor}
      className={className}
    />
  );
}
