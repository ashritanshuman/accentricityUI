"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbBreadcrumbsNormalBreadcrumbComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbBreadcrumbsNormalBreadcrumbComponent({
  title = "Normal Breadcrumb",
  label,
  accentColor,
  className,
}: PbBreadcrumbsNormalBreadcrumbComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="breadcrumbs"
      styleKey="normal-breadcrumb"
      index={3}
      accentColor={accentColor}
      className={className}
    />
  );
}
