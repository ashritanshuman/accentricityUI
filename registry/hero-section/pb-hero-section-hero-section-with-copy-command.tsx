"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbHeroSectionHeroSectionWithCopyCommandComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbHeroSectionHeroSectionWithCopyCommandComponent({
  title = "Hero Section with Copy Command",
  label,
  accentColor,
  className,
}: PbHeroSectionHeroSectionWithCopyCommandComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="hero-section"
      styleKey="hero-section-with-copy-command"
      index={39}
      accentColor={accentColor}
      className={className}
    />
  );
}
