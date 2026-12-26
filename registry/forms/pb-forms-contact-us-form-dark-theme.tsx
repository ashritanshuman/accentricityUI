"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbFormsContactUsFormDarkThemeComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbFormsContactUsFormDarkThemeComponent({
  title = "Contact us Form Dark Theme",
  label,
  accentColor,
  className,
}: PbFormsContactUsFormDarkThemeComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="forms"
      styleKey="contact-us-form-dark-theme"
      index={4}
      accentColor={accentColor}
      className={className}
    />
  );
}
