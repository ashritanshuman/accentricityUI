"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbCtaSimpleCtaSectionComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbCtaSimpleCtaSectionComponent({
  title = "Simple CTA Section",
  label,
  accentColor,
  className,
}: PbCtaSimpleCtaSectionComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="cta"
      styleKey="simple-cta-section"
      index={9}
      accentColor={accentColor}
      className={className}
    />
  );
}
