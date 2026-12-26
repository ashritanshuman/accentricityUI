"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbDropdownsDropdownMenuComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbDropdownsDropdownMenuComponent({
  title = "Dropdown Menu",
  label,
  accentColor,
  className,
}: PbDropdownsDropdownMenuComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="dropdowns"
      styleKey="dropdown-menu"
      index={1}
      accentColor={accentColor}
      className={className}
    />
  );
}
