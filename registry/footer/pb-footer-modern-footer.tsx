"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbFooterModernFooterComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbFooterModernFooterComponent({
  title = "Modern Footer",
  label,
  accentColor,
  className,
}: PbFooterModernFooterComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="footer"
      styleKey="modern-footer"
      index={15}
      accentColor={accentColor}
      className={className}
    />
  );
}
