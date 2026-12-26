"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbInputsMinimalUserNameInputFieldComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbInputsMinimalUserNameInputFieldComponent({
  title = "Minimal User Name Input Field",
  label,
  accentColor,
  className,
}: PbInputsMinimalUserNameInputFieldComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="inputs"
      styleKey="minimal-user-name-input-field"
      index={3}
      accentColor={accentColor}
      className={className}
    />
  );
}
