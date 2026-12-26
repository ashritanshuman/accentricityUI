"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbHeroSectionHeroSectionWithActionButtonsComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbHeroSectionHeroSectionWithActionButtonsComponent({
  title = "Hero Section with Action Buttons",
  label,
  accentColor,
  className,
}: PbHeroSectionHeroSectionWithActionButtonsComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="hero-section"
      styleKey="hero-section-with-action-buttons"
      index={59}
      accentColor={accentColor}
      className={className}
    />
  );
}
