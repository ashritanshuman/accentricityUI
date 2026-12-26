"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbButtonsButtonWithDualBorderAnimationComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbButtonsButtonWithDualBorderAnimationComponent({
  title = "Button with Dual Border animation",
  label,
  accentColor,
  className,
}: PbButtonsButtonWithDualBorderAnimationComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="buttons"
      styleKey="button-with-dual-border-animation"
      index={16}
      accentColor={accentColor}
      className={className}
    />
  );
}
