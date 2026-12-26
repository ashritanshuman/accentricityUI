"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbButtonsTextRollingAnimationButtonComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbButtonsTextRollingAnimationButtonComponent({
  title = "Text Rolling Animation Button",
  label,
  accentColor,
  className,
}: PbButtonsTextRollingAnimationButtonComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="buttons"
      styleKey="text-rolling-animation-button"
      index={10}
      accentColor={accentColor}
      className={className}
    />
  );
}
