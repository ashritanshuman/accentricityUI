"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbBreadcrumbsModernLightBreadcrumbComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbBreadcrumbsModernLightBreadcrumbComponent({
  title = "Modern Light Breadcrumb",
  label,
  accentColor,
  className,
}: PbBreadcrumbsModernLightBreadcrumbComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="breadcrumbs"
      styleKey="modern-light-breadcrumb"
      index={2}
      accentColor={accentColor}
      className={className}
    />
  );
}
