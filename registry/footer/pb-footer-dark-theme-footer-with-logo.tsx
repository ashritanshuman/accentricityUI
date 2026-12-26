"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbFooterDarkThemeFooterWithLogoComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbFooterDarkThemeFooterWithLogoComponent({
  title = "Dark Theme Footer with Logo",
  label,
  accentColor,
  className,
}: PbFooterDarkThemeFooterWithLogoComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="footer"
      styleKey="dark-theme-footer-with-logo"
      index={18}
      accentColor={accentColor}
      className={className}
    />
  );
}
