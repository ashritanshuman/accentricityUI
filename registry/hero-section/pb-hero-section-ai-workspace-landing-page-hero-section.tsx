"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbHeroSectionAiWorkspaceLandingPageHeroSectionComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbHeroSectionAiWorkspaceLandingPageHeroSectionComponent({
  title = "AI Workspace Landing Page Hero Section",
  label,
  accentColor,
  className,
}: PbHeroSectionAiWorkspaceLandingPageHeroSectionComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="hero-section"
      styleKey="ai-workspace-landing-page-hero-section"
      index={24}
      accentColor={accentColor}
      className={className}
    />
  );
}
