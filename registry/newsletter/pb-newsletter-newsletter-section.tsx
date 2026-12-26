"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbNewsletterNewsletterSectionComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbNewsletterNewsletterSectionComponent({
  title = "Newsletter Section",
  label,
  accentColor,
  className,
}: PbNewsletterNewsletterSectionComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="newsletter"
      styleKey="newsletter-section"
      index={2}
      accentColor={accentColor}
      className={className}
    />
  );
}
