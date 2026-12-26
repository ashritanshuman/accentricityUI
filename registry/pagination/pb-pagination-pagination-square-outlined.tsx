"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbPaginationPaginationSquareOutlinedComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbPaginationPaginationSquareOutlinedComponent({
  title = "Pagination Square Outlined",
  label,
  accentColor,
  className,
}: PbPaginationPaginationSquareOutlinedComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="pagination"
      styleKey="pagination-square-outlined"
      index={4}
      accentColor={accentColor}
      className={className}
    />
  );
}
