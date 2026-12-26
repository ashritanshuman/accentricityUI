"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbSearchBarSearchBar3ComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbSearchBarSearchBar3Component({
  title = "Search Bar (Style 3)",
  label,
  accentColor,
  className,
}: PbSearchBarSearchBar3ComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="search-bar"
      styleKey="search-bar"
      index={5}
      accentColor={accentColor}
      className={className}
    />
  );
}
