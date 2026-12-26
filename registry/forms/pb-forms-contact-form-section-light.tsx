"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbFormsContactFormSectionLightComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbFormsContactFormSectionLightComponent({
  title = "Contact Form Section (Light)",
  label,
  accentColor,
  className,
}: PbFormsContactFormSectionLightComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="forms"
      styleKey="contact-form-section-light"
      index={21}
      accentColor={accentColor}
      className={className}
    />
  );
}
