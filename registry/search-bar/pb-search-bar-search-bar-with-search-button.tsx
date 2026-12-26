"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbSearchBarSearchBarWithSearchButtonComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbSearchBarSearchBarWithSearchButtonComponent({
  title = "Search Bar with Search Button",
  label,
  accentColor,
  className,
}: PbSearchBarSearchBarWithSearchButtonComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="search-bar"
      styleKey="search-bar-with-search-button"
      index={6}
      accentColor={accentColor}
      className={className}
    />
  );
}
