"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbToggleSwitchToggleSwitchMediumComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbToggleSwitchToggleSwitchMediumComponent({
  title = "Toggle Switch Medium",
  label,
  accentColor,
  className,
}: PbToggleSwitchToggleSwitchMediumComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="toggle-switch"
      styleKey="toggle-switch-medium"
      index={3}
      accentColor={accentColor}
      className={className}
    />
  );
}
