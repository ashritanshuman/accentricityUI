"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbToggleSwitchToggleSwitchBigComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbToggleSwitchToggleSwitchBigComponent({
  title = "Toggle Switch Big",
  label,
  accentColor,
  className,
}: PbToggleSwitchToggleSwitchBigComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="toggle-switch"
      styleKey="toggle-switch-big"
      index={4}
      accentColor={accentColor}
      className={className}
    />
  );
}
