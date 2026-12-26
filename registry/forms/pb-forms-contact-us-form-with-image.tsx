"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbFormsContactUsFormWithImageComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbFormsContactUsFormWithImageComponent({
  title = "Contact Us Form with Image",
  label,
  accentColor,
  className,
}: PbFormsContactUsFormWithImageComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="forms"
      styleKey="contact-us-form-with-image"
      index={8}
      accentColor={accentColor}
      className={className}
    />
  );
}
