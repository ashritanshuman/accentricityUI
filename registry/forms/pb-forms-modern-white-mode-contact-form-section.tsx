"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbFormsModernWhiteModeContactFormSectionComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbFormsModernWhiteModeContactFormSectionComponent({
  title = "Modern White Mode Contact Form Section",
  label,
  accentColor,
  className,
}: PbFormsModernWhiteModeContactFormSectionComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="forms"
      styleKey="modern-white-mode-contact-form-section"
      index={3}
      accentColor={accentColor}
      className={className}
    />
  );
}
