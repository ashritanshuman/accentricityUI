"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbFooterModernWebsiteFooterComponentComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbFooterModernWebsiteFooterComponentComponent({
  title = "Modern Website Footer Component",
  label,
  accentColor,
  className,
}: PbFooterModernWebsiteFooterComponentComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="footer"
      styleKey="modern-website-footer-component"
      index={10}
      accentColor={accentColor}
      className={className}
    />
  );
}
