"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbNotFoundPagesSimple404ErrorPageComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbNotFoundPagesSimple404ErrorPageComponent({
  title = "Simple 404 Error Page",
  label,
  accentColor,
  className,
}: PbNotFoundPagesSimple404ErrorPageComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="not-found-pages"
      styleKey="simple-404-error-page"
      index={3}
      accentColor={accentColor}
      className={className}
    />
  );
}
