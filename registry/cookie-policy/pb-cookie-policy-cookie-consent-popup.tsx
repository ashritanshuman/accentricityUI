"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbCookiePolicyCookieConsentPopupComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbCookiePolicyCookieConsentPopupComponent({
  title = "Cookie Consent Popup",
  label,
  accentColor,
  className,
}: PbCookiePolicyCookieConsentPopupComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="cookie-policy"
      styleKey="cookie-consent-popup"
      index={1}
      accentColor={accentColor}
      className={className}
    />
  );
}
