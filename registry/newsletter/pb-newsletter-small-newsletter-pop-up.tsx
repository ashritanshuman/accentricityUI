"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbNewsletterSmallNewsletterPopUpComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbNewsletterSmallNewsletterPopUpComponent({
  title = "Small Newsletter Pop-Up",
  label,
  accentColor,
  className,
}: PbNewsletterSmallNewsletterPopUpComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="newsletter"
      styleKey="small-newsletter-pop-up"
      index={9}
      accentColor={accentColor}
      className={className}
    />
  );
}
