"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbFormsMinimalistTwoColumnContactFormSectionComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbFormsMinimalistTwoColumnContactFormSectionComponent({
  title = "Minimalist Two Column Contact Form Section",
  label,
  accentColor,
  className,
}: PbFormsMinimalistTwoColumnContactFormSectionComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="forms"
      styleKey="minimalist-two-column-contact-form-section"
      index={2}
      accentColor={accentColor}
      className={className}
    />
  );
}
