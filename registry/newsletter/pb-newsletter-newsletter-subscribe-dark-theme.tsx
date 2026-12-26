"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbNewsletterNewsletterSubscribeDarkThemeComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbNewsletterNewsletterSubscribeDarkThemeComponent({
  title = "Newsletter Subscribe Dark Theme",
  label,
  accentColor,
  className,
}: PbNewsletterNewsletterSubscribeDarkThemeComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="newsletter"
      styleKey="newsletter-subscribe-dark-theme"
      index={1}
      accentColor={accentColor}
      className={className}
    />
  );
}
