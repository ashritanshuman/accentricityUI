"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbFooterCompanyFooterWithContactComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbFooterCompanyFooterWithContactComponent({
  title = "Company Footer with Contact",
  label,
  accentColor,
  className,
}: PbFooterCompanyFooterWithContactComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="footer"
      styleKey="company-footer-with-contact"
      index={17}
      accentColor={accentColor}
      className={className}
    />
  );
}
