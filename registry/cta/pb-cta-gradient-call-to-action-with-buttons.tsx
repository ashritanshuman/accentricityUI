"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbCtaGradientCallToActionWithButtonsComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbCtaGradientCallToActionWithButtonsComponent({
  title = "Gradient Call to Action with Buttons",
  label,
  accentColor,
  className,
}: PbCtaGradientCallToActionWithButtonsComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="cta"
      styleKey="gradient-call-to-action-with-buttons"
      index={16}
      accentColor={accentColor}
      className={className}
    />
  );
}
