"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbNotFoundPagesPageNotFoundInDarkThemeComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbNotFoundPagesPageNotFoundInDarkThemeComponent({
  title = "Page not Found in Dark theme",
  label,
  accentColor,
  className,
}: PbNotFoundPagesPageNotFoundInDarkThemeComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="not-found-pages"
      styleKey="page-not-found-in-dark-theme"
      index={1}
      accentColor={accentColor}
      className={className}
    />
  );
}
