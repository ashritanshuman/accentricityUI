"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbSearchBarSearchBarRoundedComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbSearchBarSearchBarRoundedComponent({
  title = "Search Bar rounded",
  label,
  accentColor,
  className,
}: PbSearchBarSearchBarRoundedComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="search-bar"
      styleKey="search-bar-rounded"
      index={3}
      accentColor={accentColor}
      className={className}
    />
  );
}
