"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbDropdownsUserSelectDropdownComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbDropdownsUserSelectDropdownComponent({
  title = "User Select Dropdown",
  label,
  accentColor,
  className,
}: PbDropdownsUserSelectDropdownComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="dropdowns"
      styleKey="user-select-dropdown"
      index={3}
      accentColor={accentColor}
      className={className}
    />
  );
}
