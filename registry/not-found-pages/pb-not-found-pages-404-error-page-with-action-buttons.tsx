"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbNotFoundPages404ErrorPageWithActionButtonsComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbNotFoundPages404ErrorPageWithActionButtonsComponent({
  title = "404 Error Page with Action Buttons",
  label,
  accentColor,
  className,
}: PbNotFoundPages404ErrorPageWithActionButtonsComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="not-found-pages"
      styleKey="404-error-page-with-action-buttons"
      index={2}
      accentColor={accentColor}
      className={className}
    />
  );
}
