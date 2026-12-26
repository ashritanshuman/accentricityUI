"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbTooltipsInteractiveButtonWithAddToLibraryTooltipComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbTooltipsInteractiveButtonWithAddToLibraryTooltipComponent({
  title = "Interactive Button With Add To Library Tooltip",
  label,
  accentColor,
  className,
}: PbTooltipsInteractiveButtonWithAddToLibraryTooltipComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="tooltips"
      styleKey="interactive-button-with-add-to-library-tooltip"
      index={2}
      accentColor={accentColor}
      className={className}
    />
  );
}
