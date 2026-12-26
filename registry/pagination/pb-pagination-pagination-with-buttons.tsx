"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbPaginationPaginationWithButtonsComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbPaginationPaginationWithButtonsComponent({
  title = "Pagination with Buttons",
  label,
  accentColor,
  className,
}: PbPaginationPaginationWithButtonsComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="pagination"
      styleKey="pagination-with-buttons"
      index={6}
      accentColor={accentColor}
      className={className}
    />
  );
}
