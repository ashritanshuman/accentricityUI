"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbFormsContactFormSectionDarkComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbFormsContactFormSectionDarkComponent({
  title = "Contact Form Section (Dark)",
  label,
  accentColor,
  className,
}: PbFormsContactFormSectionDarkComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="forms"
      styleKey="contact-form-section-dark"
      index={15}
      accentColor={accentColor}
      className={className}
    />
  );
}
