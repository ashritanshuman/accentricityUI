"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbAboutAboutSectionWithPlayVideoIconComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbAboutAboutSectionWithPlayVideoIconComponent({
  title = "About Section with Play Video Icon",
  label,
  accentColor,
  className,
}: PbAboutAboutSectionWithPlayVideoIconComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="about"
      styleKey="about-section-with-play-video-icon"
      index={4}
      accentColor={accentColor}
      className={className}
    />
  );
}
