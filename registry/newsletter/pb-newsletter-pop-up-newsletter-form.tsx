"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbNewsletterPopUpNewsletterFormComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbNewsletterPopUpNewsletterFormComponent({
  title = "Pop-Up Newsletter Form",
  label,
  accentColor,
  className,
}: PbNewsletterPopUpNewsletterFormComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="newsletter"
      styleKey="pop-up-newsletter-form"
      index={3}
      accentColor={accentColor}
      className={className}
    />
  );
}
