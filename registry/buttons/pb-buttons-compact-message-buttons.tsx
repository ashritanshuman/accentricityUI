"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbButtonsCompactMessageButtonsComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbButtonsCompactMessageButtonsComponent({
  title = "Compact Message Buttons",
  label,
  accentColor,
  className,
}: PbButtonsCompactMessageButtonsComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="buttons"
      styleKey="compact-message-buttons"
      index={8}
      accentColor={accentColor}
      className={className}
    />
  );
}
