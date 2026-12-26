"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbFormsLeadGenerationFormWithBackgroundElementsComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbFormsLeadGenerationFormWithBackgroundElementsComponent({
  title = "Lead Generation Form with Background Elements",
  label,
  accentColor,
  className,
}: PbFormsLeadGenerationFormWithBackgroundElementsComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="forms"
      styleKey="lead-generation-form-with-background-elements"
      index={1}
      accentColor={accentColor}
      className={className}
    />
  );
}
