"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbPaginationPaginationNavigationBarComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbPaginationPaginationNavigationBarComponent({
  title = "Pagination Navigation Bar",
  label,
  accentColor,
  className,
}: PbPaginationPaginationNavigationBarComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="pagination"
      styleKey="pagination-navigation-bar"
      index={5}
      accentColor={accentColor}
      className={className}
    />
  );
}
