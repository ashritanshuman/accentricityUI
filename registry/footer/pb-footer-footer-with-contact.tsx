"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbFooterFooterWithContactComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbFooterFooterWithContactComponent({
  title = "Footer With Contact",
  label,
  accentColor,
  className,
}: PbFooterFooterWithContactComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="footer"
      styleKey="footer-with-contact"
      index={13}
      accentColor={accentColor}
      className={className}
    />
  );
}
