"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbInputsNameInputFieldComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbInputsNameInputFieldComponent({
  title = "Name Input Field",
  label,
  accentColor,
  className,
}: PbInputsNameInputFieldComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="inputs"
      styleKey="name-input-field"
      index={16}
      accentColor={accentColor}
      className={className}
    />
  );
}
