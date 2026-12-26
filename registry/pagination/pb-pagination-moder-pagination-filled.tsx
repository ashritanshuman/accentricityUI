"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbPaginationModerPaginationFilledComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbPaginationModerPaginationFilledComponent({
  title = "Moder Pagination Filled",
  label,
  accentColor,
  className,
}: PbPaginationModerPaginationFilledComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="pagination"
      styleKey="moder-pagination-filled"
      index={3}
      accentColor={accentColor}
      className={className}
    />
  );
}
