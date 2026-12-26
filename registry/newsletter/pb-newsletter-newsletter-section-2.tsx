"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbNewsletterNewsletterSection2ComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbNewsletterNewsletterSection2Component({
  title = "Newsletter Section (Style 2)",
  label,
  accentColor,
  className,
}: PbNewsletterNewsletterSection2ComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="newsletter"
      styleKey="newsletter-section"
      index={10}
      accentColor={accentColor}
      className={className}
    />
  );
}
