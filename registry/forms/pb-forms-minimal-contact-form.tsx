"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbFormsMinimalContactFormComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbFormsMinimalContactFormComponent({
  title = "Minimal Contact Form",
  label,
  accentColor,
  className,
}: PbFormsMinimalContactFormComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="forms"
      styleKey="minimal-contact-form"
      index={20}
      accentColor={accentColor}
      className={className}
    />
  );
}
