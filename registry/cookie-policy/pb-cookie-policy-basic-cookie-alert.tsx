"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbCookiePolicyBasicCookieAlertComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbCookiePolicyBasicCookieAlertComponent({
  title = "Basic Cookie Alert",
  label,
  accentColor,
  className,
}: PbCookiePolicyBasicCookieAlertComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="cookie-policy"
      styleKey="basic-cookie-alert"
      index={2}
      accentColor={accentColor}
      className={className}
    />
  );
}
