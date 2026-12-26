"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbTabsSelectOptionTabComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbTabsSelectOptionTabComponent({
  title = "Select Option Tab",
  label,
  accentColor,
  className,
}: PbTabsSelectOptionTabComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="tabs"
      styleKey="select-option-tab"
      index={1}
      accentColor={accentColor}
      className={className}
    />
  );
}
