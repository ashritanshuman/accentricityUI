"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbDropdownsQuickActionDropdownComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbDropdownsQuickActionDropdownComponent({
  title = "Quick Action Dropdown",
  label,
  accentColor,
  className,
}: PbDropdownsQuickActionDropdownComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="dropdowns"
      styleKey="quick-action-dropdown"
      index={2}
      accentColor={accentColor}
      className={className}
    />
  );
}
