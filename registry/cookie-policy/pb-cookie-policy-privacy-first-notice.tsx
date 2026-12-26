"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbCookiePolicyPrivacyFirstNoticeComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbCookiePolicyPrivacyFirstNoticeComponent({
  title = "Privacy First Notice",
  label,
  accentColor,
  className,
}: PbCookiePolicyPrivacyFirstNoticeComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="cookie-policy"
      styleKey="privacy-first-notice"
      index={4}
      accentColor={accentColor}
      className={className}
    />
  );
}
