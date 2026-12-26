"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbBadgeGreenBadgeForHeroSectionComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbBadgeGreenBadgeForHeroSectionComponent({
  title = "Green Badge for Hero Section",
  label,
  accentColor,
  className,
}: PbBadgeGreenBadgeForHeroSectionComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="badge"
      styleKey="green-badge-for-hero-section"
      index={13}
      accentColor={accentColor}
      className={className}
    />
  );
}
