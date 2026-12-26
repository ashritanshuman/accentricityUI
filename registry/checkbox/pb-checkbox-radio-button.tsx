"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbCheckboxRadioButtonComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbCheckboxRadioButtonComponent({
  title = "Radio Button",
  label,
  accentColor,
  className,
}: PbCheckboxRadioButtonComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="checkbox"
      styleKey="radio-button"
      index={3}
      accentColor={accentColor}
      className={className}
    />
  );
}
