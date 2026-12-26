"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbSearchBarSearchBar2ComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbSearchBarSearchBar2Component({
  title = "Search Bar (Style 2)",
  label,
  accentColor,
  className,
}: PbSearchBarSearchBar2ComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="search-bar"
      styleKey="search-bar"
      index={4}
      accentColor={accentColor}
      className={className}
    />
  );
}
