"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbButtonsPremiumButtonsComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbButtonsPremiumButtonsComponent({
  title = "Premium Buttons",
  label,
  accentColor,
  className,
}: PbButtonsPremiumButtonsComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="buttons"
      styleKey="premium-buttons"
      index={7}
      accentColor={accentColor}
      className={className}
    />
  );
}
