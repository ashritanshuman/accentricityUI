"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbFormsModernHelpAndInquiryContactFormComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbFormsModernHelpAndInquiryContactFormComponent({
  title = "Modern Help And Inquiry Contact Form",
  label,
  accentColor,
  className,
}: PbFormsModernHelpAndInquiryContactFormComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="forms"
      styleKey="modern-help-and-inquiry-contact-form"
      index={7}
      accentColor={accentColor}
      className={className}
    />
  );
}
