"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbSearchBarSearchBarWithIconComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbSearchBarSearchBarWithIconComponent({
  title = "Search Bar with Icon",
  label,
  accentColor,
  className,
}: PbSearchBarSearchBarWithIconComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="search-bar"
      styleKey="search-bar-with-icon"
      index={1}
      accentColor={accentColor}
      className={className}
    />
  );
}
