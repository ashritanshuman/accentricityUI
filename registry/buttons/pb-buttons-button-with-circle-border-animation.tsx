"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbButtonsButtonWithCircleBorderAnimationComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbButtonsButtonWithCircleBorderAnimationComponent({
  title = "Button with Circle Border animation",
  label,
  accentColor,
  className,
}: PbButtonsButtonWithCircleBorderAnimationComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="buttons"
      styleKey="button-with-circle-border-animation"
      index={17}
      accentColor={accentColor}
      className={className}
    />
  );
}
