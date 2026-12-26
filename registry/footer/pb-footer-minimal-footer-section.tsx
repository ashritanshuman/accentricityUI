"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbFooterMinimalFooterSectionComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbFooterMinimalFooterSectionComponent({
  title = "Minimal Footer Section",
  label,
  accentColor,
  className,
}: PbFooterMinimalFooterSectionComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="footer"
      styleKey="minimal-footer-section"
      index={12}
      accentColor={accentColor}
      className={className}
    />
  );
}
