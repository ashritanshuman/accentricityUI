"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbPaginationNumberedPaginationWithNavigationComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbPaginationNumberedPaginationWithNavigationComponent({
  title = "Numbered Pagination with Navigation",
  label,
  accentColor,
  className,
}: PbPaginationNumberedPaginationWithNavigationComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="pagination"
      styleKey="numbered-pagination-with-navigation"
      index={2}
      accentColor={accentColor}
      className={className}
    />
  );
}
