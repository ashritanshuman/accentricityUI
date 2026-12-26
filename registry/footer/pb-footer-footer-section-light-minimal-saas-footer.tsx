"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbFooterFooterSectionLightMinimalSaasFooterComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbFooterFooterSectionLightMinimalSaasFooterComponent({
  title = "Footer Section - Light Minimal SaaS Footer",
  label,
  accentColor,
  className,
}: PbFooterFooterSectionLightMinimalSaasFooterComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="footer"
      styleKey="footer-section-light-minimal-saas-footer"
      index={8}
      accentColor={accentColor}
      className={className}
    />
  );
}
