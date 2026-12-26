"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbPaginationPaginationComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbPaginationPaginationComponent({
  title = "Pagination",
  label,
  accentColor,
  className,
}: PbPaginationPaginationComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="pagination"
      styleKey="pagination"
      index={1}
      accentColor={accentColor}
      className={className}
    />
  );
}
