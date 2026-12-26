"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbButtonsEasyAccessButtonsComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbButtonsEasyAccessButtonsComponent({
  title = "Easy Access Buttons",
  label,
  accentColor,
  className,
}: PbButtonsEasyAccessButtonsComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="buttons"
      styleKey="easy-access-buttons"
      index={2}
      accentColor={accentColor}
      className={className}
    />
  );
}
