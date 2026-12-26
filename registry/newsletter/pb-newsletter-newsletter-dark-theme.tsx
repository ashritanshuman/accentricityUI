"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbNewsletterNewsletterDarkThemeComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbNewsletterNewsletterDarkThemeComponent({
  title = "Newsletter Dark Theme",
  label,
  accentColor,
  className,
}: PbNewsletterNewsletterDarkThemeComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="newsletter"
      styleKey="newsletter-dark-theme"
      index={11}
      accentColor={accentColor}
      className={className}
    />
  );
}
