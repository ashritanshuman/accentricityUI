"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbTooltipsSocialMediaIconsWithHoverTooltipsComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbTooltipsSocialMediaIconsWithHoverTooltipsComponent({
  title = "Social Media Icons With Hover Tooltips",
  label,
  accentColor,
  className,
}: PbTooltipsSocialMediaIconsWithHoverTooltipsComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="tooltips"
      styleKey="social-media-icons-with-hover-tooltips"
      index={1}
      accentColor={accentColor}
      className={className}
    />
  );
}
