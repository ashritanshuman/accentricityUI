"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbHeroSectionAiStartupHeroSectionComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbHeroSectionAiStartupHeroSectionComponent({
  title = "AI Startup Hero Section",
  label,
  accentColor,
  className,
}: PbHeroSectionAiStartupHeroSectionComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="hero-section"
      styleKey="ai-startup-hero-section"
      index={47}
      accentColor={accentColor}
      className={className}
    />
  );
}
