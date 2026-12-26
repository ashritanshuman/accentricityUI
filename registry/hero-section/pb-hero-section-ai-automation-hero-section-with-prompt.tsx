"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbHeroSectionAiAutomationHeroSectionWithPromptComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbHeroSectionAiAutomationHeroSectionWithPromptComponent({
  title = "AI Automation Hero Section With Prompt",
  label,
  accentColor,
  className,
}: PbHeroSectionAiAutomationHeroSectionWithPromptComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="hero-section"
      styleKey="ai-automation-hero-section-with-prompt"
      index={28}
      accentColor={accentColor}
      className={className}
    />
  );
}
