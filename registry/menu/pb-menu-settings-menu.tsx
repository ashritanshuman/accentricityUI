"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbMenuSettingsMenuComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbMenuSettingsMenuComponent({
  title = "Settings Menu",
  label,
  accentColor,
  className,
}: PbMenuSettingsMenuComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="menu"
      styleKey="settings-menu"
      index={1}
      accentColor={accentColor}
      className={className}
    />
  );
}
