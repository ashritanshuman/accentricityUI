"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbBreadcrumbsSlashBreadcrumbComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbBreadcrumbsSlashBreadcrumbComponent({
  title = "Slash Breadcrumb",
  label,
  accentColor,
  className,
}: PbBreadcrumbsSlashBreadcrumbComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="breadcrumbs"
      styleKey="slash-breadcrumb"
      index={4}
      accentColor={accentColor}
      className={className}
    />
  );
}
