"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbButtonsGlowingButtonWithHoverEffectComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbButtonsGlowingButtonWithHoverEffectComponent({
  title = "Glowing Button with Hover effect",
  label,
  accentColor,
  className,
}: PbButtonsGlowingButtonWithHoverEffectComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="buttons"
      styleKey="glowing-button-with-hover-effect"
      index={1}
      accentColor={accentColor}
      className={className}
    />
  );
}
