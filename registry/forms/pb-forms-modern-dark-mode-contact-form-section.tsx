"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbFormsModernDarkModeContactFormSectionComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbFormsModernDarkModeContactFormSectionComponent({
  title = "Modern Dark Mode Contact Form Section",
  label,
  accentColor,
  className,
}: PbFormsModernDarkModeContactFormSectionComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="forms"
      styleKey="modern-dark-mode-contact-form-section"
      index={14}
      accentColor={accentColor}
      className={className}
    />
  );
}
