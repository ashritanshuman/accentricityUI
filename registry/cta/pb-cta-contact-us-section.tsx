"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbCtaContactUsSectionComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbCtaContactUsSectionComponent({
  title = "Contact Us Section",
  label,
  accentColor,
  className,
}: PbCtaContactUsSectionComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="cta"
      styleKey="contact-us-section"
      index={3}
      accentColor={accentColor}
      className={className}
    />
  );
}
