"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbFooterGradientFooterWithLogoComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbFooterGradientFooterWithLogoComponent({
  title = "Gradient Footer with Logo",
  label,
  accentColor,
  className,
}: PbFooterGradientFooterWithLogoComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="footer"
      styleKey="gradient-footer-with-logo"
      index={19}
      accentColor={accentColor}
      className={className}
    />
  );
}
