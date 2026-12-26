"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbFormsMinimalContactUsFormComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbFormsMinimalContactUsFormComponent({
  title = "Minimal Contact Us Form",
  label,
  accentColor,
  className,
}: PbFormsMinimalContactUsFormComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="forms"
      styleKey="minimal-contact-us-form"
      index={18}
      accentColor={accentColor}
      className={className}
    />
  );
}
