"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbFooterWebsiteFooterWithCompanyInformationComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbFooterWebsiteFooterWithCompanyInformationComponent({
  title = "Website Footer with Company Information",
  label,
  accentColor,
  className,
}: PbFooterWebsiteFooterWithCompanyInformationComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="footer"
      styleKey="website-footer-with-company-information"
      index={1}
      accentColor={accentColor}
      className={className}
    />
  );
}
