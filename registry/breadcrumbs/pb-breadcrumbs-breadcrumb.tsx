"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbBreadcrumbsBreadcrumbComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbBreadcrumbsBreadcrumbComponent({
  title = "Breadcrumb",
  label,
  accentColor,
  className,
}: PbBreadcrumbsBreadcrumbComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="breadcrumbs"
      styleKey="breadcrumb"
      index={1}
      accentColor={accentColor}
      className={className}
    />
  );
}
