"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbHeroSectionAiAgentHeroSectionComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbHeroSectionAiAgentHeroSectionComponent({
  title = "AI Agent Hero Section",
  label,
  accentColor,
  className,
}: PbHeroSectionAiAgentHeroSectionComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="hero-section"
      styleKey="ai-agent-hero-section"
      index={25}
      accentColor={accentColor}
      className={className}
    />
  );
}
