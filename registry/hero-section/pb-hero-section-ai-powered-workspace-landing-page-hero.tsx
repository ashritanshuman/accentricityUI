"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbHeroSectionAiPoweredWorkspaceLandingPageHeroComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbHeroSectionAiPoweredWorkspaceLandingPageHeroComponent({
  title = "AI Powered Workspace Landing Page Hero",
  label,
  accentColor,
  className,
}: PbHeroSectionAiPoweredWorkspaceLandingPageHeroComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="hero-section"
      styleKey="ai-powered-workspace-landing-page-hero"
      index={7}
      accentColor={accentColor}
      className={className}
    />
  );
}
