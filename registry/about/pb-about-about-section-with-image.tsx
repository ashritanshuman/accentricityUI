"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbAboutAboutSectionWithImageComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbAboutAboutSectionWithImageComponent({
  title = "About Section with Image",
  label,
  accentColor,
  className,
}: PbAboutAboutSectionWithImageComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="about"
      styleKey="about-section-with-image"
      index={6}
      accentColor={accentColor}
      className={className}
    />
  );
}
