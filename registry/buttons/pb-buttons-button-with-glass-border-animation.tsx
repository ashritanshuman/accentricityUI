"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbButtonsButtonWithGlassBorderAnimationComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbButtonsButtonWithGlassBorderAnimationComponent({
  title = "Button with Glass Border animation",
  label,
  accentColor,
  className,
}: PbButtonsButtonWithGlassBorderAnimationComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="buttons"
      styleKey="button-with-glass-border-animation"
      index={11}
      accentColor={accentColor}
      className={className}
    />
  );
}
