"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbHeroSectionHeroSectionWithAiInputComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbHeroSectionHeroSectionWithAiInputComponent({
  title = "Hero Section with AI Input",
  label,
  accentColor,
  className,
}: PbHeroSectionHeroSectionWithAiInputComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="hero-section"
      styleKey="hero-section-with-ai-input"
      index={16}
      accentColor={accentColor}
      className={className}
    />
  );
}
