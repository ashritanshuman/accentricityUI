"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbFooterModernMinimalFooterComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbFooterModernMinimalFooterComponent({
  title = "Modern Minimal Footer",
  label,
  accentColor,
  className,
}: PbFooterModernMinimalFooterComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="footer"
      styleKey="modern-minimal-footer"
      index={16}
      accentColor={accentColor}
      className={className}
    />
  );
}
