"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbFormsSimpleContactUsFormComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbFormsSimpleContactUsFormComponent({
  title = "Simple Contact Us Form",
  label,
  accentColor,
  className,
}: PbFormsSimpleContactUsFormComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="forms"
      styleKey="simple-contact-us-form"
      index={13}
      accentColor={accentColor}
      className={className}
    />
  );
}
