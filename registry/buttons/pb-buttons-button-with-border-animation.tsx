"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbButtonsButtonWithBorderAnimationComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbButtonsButtonWithBorderAnimationComponent({
  title = "Button with Border animation",
  label,
  accentColor,
  className,
}: PbButtonsButtonWithBorderAnimationComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="buttons"
      styleKey="button-with-border-animation"
      index={3}
      accentColor={accentColor}
      className={className}
    />
  );
}
