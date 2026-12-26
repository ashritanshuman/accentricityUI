"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbTrustedBrandMinimalLogoCloudComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbTrustedBrandMinimalLogoCloudComponent({
  title = "Minimal Logo Cloud",
  label,
  accentColor,
  className,
}: PbTrustedBrandMinimalLogoCloudComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="trusted-brand"
      styleKey="minimal-logo-cloud"
      index={13}
      accentColor={accentColor}
      className={className}
    />
  );
}
