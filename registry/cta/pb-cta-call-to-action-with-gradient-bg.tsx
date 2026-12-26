"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbCtaCallToActionWithGradientBgComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbCtaCallToActionWithGradientBgComponent({
  title = "Call to Action with Gradient BG",
  label,
  accentColor,
  className,
}: PbCtaCallToActionWithGradientBgComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="cta"
      styleKey="call-to-action-with-gradient-bg"
      index={11}
      accentColor={accentColor}
      className={className}
    />
  );
}
