"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbButtonsBorderedButtonsComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbButtonsBorderedButtonsComponent({
  title = "Bordered Buttons",
  label,
  accentColor,
  className,
}: PbButtonsBorderedButtonsComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="buttons"
      styleKey="bordered-buttons"
      index={13}
      accentColor={accentColor}
      className={className}
    />
  );
}
