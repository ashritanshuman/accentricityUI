"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbButtonsQuickActionButtonsComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbButtonsQuickActionButtonsComponent({
  title = "Quick Action Buttons",
  label,
  accentColor,
  className,
}: PbButtonsQuickActionButtonsComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="buttons"
      styleKey="quick-action-buttons"
      index={15}
      accentColor={accentColor}
      className={className}
    />
  );
}
