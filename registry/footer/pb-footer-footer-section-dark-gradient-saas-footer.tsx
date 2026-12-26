"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbFooterFooterSectionDarkGradientSaasFooterComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbFooterFooterSectionDarkGradientSaasFooterComponent({
  title = "Footer Section - Dark Gradient SaaS Footer",
  label,
  accentColor,
  className,
}: PbFooterFooterSectionDarkGradientSaasFooterComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="footer"
      styleKey="footer-section-dark-gradient-saas-footer"
      index={7}
      accentColor={accentColor}
      className={className}
    />
  );
}
