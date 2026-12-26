"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbButtonsButtonWithColorfulBorderAnimationComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbButtonsButtonWithColorfulBorderAnimationComponent({
  title = "Button with Colorful Border animation",
  label,
  accentColor,
  className,
}: PbButtonsButtonWithColorfulBorderAnimationComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="buttons"
      styleKey="button-with-colorful-border-animation"
      index={6}
      accentColor={accentColor}
      className={className}
    />
  );
}
