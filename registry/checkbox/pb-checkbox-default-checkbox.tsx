"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbCheckboxDefaultCheckboxComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbCheckboxDefaultCheckboxComponent({
  title = "Default Checkbox",
  label,
  accentColor,
  className,
}: PbCheckboxDefaultCheckboxComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="checkbox"
      styleKey="default-checkbox"
      index={4}
      accentColor={accentColor}
      className={className}
    />
  );
}
