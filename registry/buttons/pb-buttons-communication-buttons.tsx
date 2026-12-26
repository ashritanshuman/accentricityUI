"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbButtonsCommunicationButtonsComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbButtonsCommunicationButtonsComponent({
  title = "Communication Buttons",
  label,
  accentColor,
  className,
}: PbButtonsCommunicationButtonsComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="buttons"
      styleKey="communication-buttons"
      index={18}
      accentColor={accentColor}
      className={className}
    />
  );
}
