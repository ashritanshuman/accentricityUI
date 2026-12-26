"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbMenuSelectMenuComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbMenuSelectMenuComponent({
  title = "Select Menu",
  label,
  accentColor,
  className,
}: PbMenuSelectMenuComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="menu"
      styleKey="select-menu"
      index={3}
      accentColor={accentColor}
      className={className}
    />
  );
}
