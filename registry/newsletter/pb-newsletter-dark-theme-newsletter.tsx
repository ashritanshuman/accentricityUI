"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbNewsletterDarkThemeNewsletterComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbNewsletterDarkThemeNewsletterComponent({
  title = "Dark Theme Newsletter",
  label,
  accentColor,
  className,
}: PbNewsletterDarkThemeNewsletterComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="newsletter"
      styleKey="dark-theme-newsletter"
      index={6}
      accentColor={accentColor}
      className={className}
    />
  );
}
