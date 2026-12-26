"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbToggleSwitchToggleSwitchOutlinedOnFocusComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbToggleSwitchToggleSwitchOutlinedOnFocusComponent({
  title = "Toggle Switch Outlined on Focus",
  label,
  accentColor,
  className,
}: PbToggleSwitchToggleSwitchOutlinedOnFocusComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="toggle-switch"
      styleKey="toggle-switch-outlined-on-focus"
      index={2}
      accentColor={accentColor}
      className={className}
    />
  );
}
