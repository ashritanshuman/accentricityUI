"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbToggleSwitchToggleSwitchDarkThemeComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbToggleSwitchToggleSwitchDarkThemeComponent({
  title = "Toggle Switch Dark Theme",
  label,
  accentColor,
  className,
}: PbToggleSwitchToggleSwitchDarkThemeComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="toggle-switch"
      styleKey="toggle-switch-dark-theme"
      index={1}
      accentColor={accentColor}
      className={className}
    />
  );
}
