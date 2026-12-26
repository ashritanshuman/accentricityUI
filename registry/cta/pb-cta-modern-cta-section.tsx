"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbCtaModernCtaSectionComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbCtaModernCtaSectionComponent({
  title = "Modern CTA Section",
  label,
  accentColor,
  className,
}: PbCtaModernCtaSectionComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="cta"
      styleKey="modern-cta-section"
      index={19}
      accentColor={accentColor}
      className={className}
    />
  );
}
