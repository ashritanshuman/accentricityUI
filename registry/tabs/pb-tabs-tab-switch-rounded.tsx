"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbTabsTabSwitchRoundedComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbTabsTabSwitchRoundedComponent({
  title = "Tab Switch Rounded",
  label,
  accentColor,
  className,
}: PbTabsTabSwitchRoundedComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="tabs"
      styleKey="tab-switch-rounded"
      index={3}
      accentColor={accentColor}
      className={className}
    />
  );
}
