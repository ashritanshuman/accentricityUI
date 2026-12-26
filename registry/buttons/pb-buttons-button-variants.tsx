"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbButtonsButtonVariantsComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbButtonsButtonVariantsComponent({
  title = "Button Variants",
  label,
  accentColor,
  className,
}: PbButtonsButtonVariantsComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="buttons"
      styleKey="button-variants"
      index={5}
      accentColor={accentColor}
      className={className}
    />
  );
}
