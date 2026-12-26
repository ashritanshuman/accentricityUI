"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbCtaCtaSectionComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbCtaCtaSectionComponent({
  title = "CTA Section",
  label,
  accentColor,
  className,
}: PbCtaCtaSectionComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="cta"
      styleKey="cta-section"
      index={5}
      accentColor={accentColor}
      className={className}
    />
  );
}
