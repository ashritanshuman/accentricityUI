"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbSearchBarSearchBarComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbSearchBarSearchBarComponent({
  title = "Search Bar",
  label,
  accentColor,
  className,
}: PbSearchBarSearchBarComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="search-bar"
      styleKey="search-bar"
      index={2}
      accentColor={accentColor}
      className={className}
    />
  );
}
