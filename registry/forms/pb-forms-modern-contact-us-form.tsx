"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbFormsModernContactUsFormComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbFormsModernContactUsFormComponent({
  title = "Modern Contact Us Form",
  label,
  accentColor,
  className,
}: PbFormsModernContactUsFormComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="forms"
      styleKey="modern-contact-us-form"
      index={10}
      accentColor={accentColor}
      className={className}
    />
  );
}
