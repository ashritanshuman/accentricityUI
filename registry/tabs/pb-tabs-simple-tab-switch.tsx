"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbTabsSimpleTabSwitchComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbTabsSimpleTabSwitchComponent({
  title = "Simple Tab Switch",
  label,
  accentColor,
  className,
}: PbTabsSimpleTabSwitchComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="tabs"
      styleKey="simple-tab-switch"
      index={4}
      accentColor={accentColor}
      className={className}
    />
  );
}
