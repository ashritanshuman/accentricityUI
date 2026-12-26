"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbCheckboxRadioOutlinedComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbCheckboxRadioOutlinedComponent({
  title = "Radio Outlined",
  label,
  accentColor,
  className,
}: PbCheckboxRadioOutlinedComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="checkbox"
      styleKey="radio-outlined"
      index={1}
      accentColor={accentColor}
      className={className}
    />
  );
}
