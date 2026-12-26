"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbButtonsActionButtonsComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbButtonsActionButtonsComponent({
  title = "Action Buttons",
  label,
  accentColor,
  className,
}: PbButtonsActionButtonsComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="buttons"
      styleKey="action-buttons"
      index={14}
      accentColor={accentColor}
      className={className}
    />
  );
}
