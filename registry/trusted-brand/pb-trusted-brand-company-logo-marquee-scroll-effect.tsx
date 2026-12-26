"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbTrustedBrandCompanyLogoMarqueeScrollEffectComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbTrustedBrandCompanyLogoMarqueeScrollEffectComponent({
  title = "Company Logo Marquee Scroll Effect",
  label,
  accentColor,
  className,
}: PbTrustedBrandCompanyLogoMarqueeScrollEffectComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="trusted-brand"
      styleKey="company-logo-marquee-scroll-effect"
      index={5}
      accentColor={accentColor}
      className={className}
    />
  );
}
