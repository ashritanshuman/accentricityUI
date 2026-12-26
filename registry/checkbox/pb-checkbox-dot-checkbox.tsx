"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbCheckboxDotCheckboxComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbCheckboxDotCheckboxComponent({
  title = "Dot Checkbox",
  label,
  accentColor,
  className,
}: PbCheckboxDotCheckboxComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="checkbox"
      styleKey="dot-checkbox"
      index={2}
      accentColor={accentColor}
      className={className}
    />
  );
}
