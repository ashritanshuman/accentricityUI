"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbFooterFooterWithNewsletterComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbFooterFooterWithNewsletterComponent({
  title = "Footer with Newsletter",
  label,
  accentColor,
  className,
}: PbFooterFooterWithNewsletterComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="footer"
      styleKey="footer-with-newsletter"
      index={11}
      accentColor={accentColor}
      className={className}
    />
  );
}
