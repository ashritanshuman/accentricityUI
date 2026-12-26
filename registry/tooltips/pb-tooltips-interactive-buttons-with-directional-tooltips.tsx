"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbTooltipsInteractiveButtonsWithDirectionalTooltipsComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbTooltipsInteractiveButtonsWithDirectionalTooltipsComponent({
  title = "Interactive Buttons With Directional Tooltips",
  label,
  accentColor,
  className,
}: PbTooltipsInteractiveButtonsWithDirectionalTooltipsComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="tooltips"
      styleKey="interactive-buttons-with-directional-tooltips"
      index={3}
      accentColor={accentColor}
      className={className}
    />
  );
}
