"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbSearchBarSearchBarWithResultComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbSearchBarSearchBarWithResultComponent({
  title = "Search Bar with Result",
  label,
  accentColor,
  className,
}: PbSearchBarSearchBarWithResultComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="search-bar"
      styleKey="search-bar-with-result"
      index={7}
      accentColor={accentColor}
      className={className}
    />
  );
}
