"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbTrustedBrandBrandPartnershipsBoxComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbTrustedBrandBrandPartnershipsBoxComponent({
  title = "Brand Partnerships Box",
  label,
  accentColor,
  className,
}: PbTrustedBrandBrandPartnershipsBoxComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="trusted-brand"
      styleKey="brand-partnerships-box"
      index={3}
      accentColor={accentColor}
      className={className}
    />
  );
}
