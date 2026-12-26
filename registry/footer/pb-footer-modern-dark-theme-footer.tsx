"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbFooterModernDarkThemeFooterComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbFooterModernDarkThemeFooterComponent({
  title = "Modern Dark theme Footer",
  label,
  accentColor,
  className,
}: PbFooterModernDarkThemeFooterComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="footer"
      styleKey="modern-dark-theme-footer"
      index={9}
      accentColor={accentColor}
      className={className}
    />
  );
}
