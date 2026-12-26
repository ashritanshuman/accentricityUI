"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbHeroSectionHeroSectionWithNavbarAnimationComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbHeroSectionHeroSectionWithNavbarAnimationComponent({
  title = "Hero Section with Navbar Animation",
  label,
  accentColor,
  className,
}: PbHeroSectionHeroSectionWithNavbarAnimationComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="hero-section"
      styleKey="hero-section-with-navbar-animation"
      index={8}
      accentColor={accentColor}
      className={className}
    />
  );
}
