"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbHeroSectionHeroSectionForAiAgentWebsiteComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbHeroSectionHeroSectionForAiAgentWebsiteComponent({
  title = "Hero Section for AI Agent Website",
  label,
  accentColor,
  className,
}: PbHeroSectionHeroSectionForAiAgentWebsiteComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="hero-section"
      styleKey="hero-section-for-ai-agent-website"
      index={38}
      accentColor={accentColor}
      className={className}
    />
  );
}
