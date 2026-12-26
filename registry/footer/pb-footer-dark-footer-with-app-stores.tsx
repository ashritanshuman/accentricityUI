"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbFooterDarkFooterWithAppStoresComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbFooterDarkFooterWithAppStoresComponent({
  title = "Dark Footer With App Stores",
  label,
  accentColor,
  className,
}: PbFooterDarkFooterWithAppStoresComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="footer"
      styleKey="dark-footer-with-app-stores"
      index={4}
      accentColor={accentColor}
      className={className}
    />
  );
}
