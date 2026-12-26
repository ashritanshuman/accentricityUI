"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbButtonsButtonWithBottomBorderAnimationComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbButtonsButtonWithBottomBorderAnimationComponent({
  title = "Button with Bottom Border animation",
  label,
  accentColor,
  className,
}: PbButtonsButtonWithBottomBorderAnimationComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="buttons"
      styleKey="button-with-bottom-border-animation"
      index={9}
      accentColor={accentColor}
      className={className}
    />
  );
}
