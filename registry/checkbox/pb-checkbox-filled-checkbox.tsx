"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbCheckboxFilledCheckboxComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbCheckboxFilledCheckboxComponent({
  title = "Filled Checkbox",
  label,
  accentColor,
  className,
}: PbCheckboxFilledCheckboxComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="checkbox"
      styleKey="filled-checkbox"
      index={5}
      accentColor={accentColor}
      className={className}
    />
  );
}
