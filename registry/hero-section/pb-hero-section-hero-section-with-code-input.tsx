"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbHeroSectionHeroSectionWithCodeInputComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbHeroSectionHeroSectionWithCodeInputComponent({
  title = "Hero Section with Code Input",
  label,
  accentColor,
  className,
}: PbHeroSectionHeroSectionWithCodeInputComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="hero-section"
      styleKey="hero-section-with-code-input"
      index={6}
      accentColor={accentColor}
      className={className}
    />
  );
}
