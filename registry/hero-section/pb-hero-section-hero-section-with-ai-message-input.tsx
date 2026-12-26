"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbHeroSectionHeroSectionWithAiMessageInputComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbHeroSectionHeroSectionWithAiMessageInputComponent({
  title = "Hero Section with AI message input",
  label,
  accentColor,
  className,
}: PbHeroSectionHeroSectionWithAiMessageInputComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="hero-section"
      styleKey="hero-section-with-ai-message-input"
      index={58}
      accentColor={accentColor}
      className={className}
    />
  );
}
