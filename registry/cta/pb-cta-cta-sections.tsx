"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbCtaCtaSectionsComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbCtaCtaSectionsComponent({
  title = "CTA Sections",
  label,
  accentColor,
  className,
}: PbCtaCtaSectionsComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="cta"
      styleKey="cta-sections"
      index={2}
      accentColor={accentColor}
      className={className}
    />
  );
}
