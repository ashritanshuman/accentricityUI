"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbTabsSelectTabWithBorderIndicatorComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbTabsSelectTabWithBorderIndicatorComponent({
  title = "Select Tab with Border Indicator",
  label,
  accentColor,
  className,
}: PbTabsSelectTabWithBorderIndicatorComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="tabs"
      styleKey="select-tab-with-border-indicator"
      index={2}
      accentColor={accentColor}
      className={className}
    />
  );
}
