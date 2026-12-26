"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbCookiePolicyPrivacyChoicesPanelComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbCookiePolicyPrivacyChoicesPanelComponent({
  title = "Privacy Choices Panel",
  label,
  accentColor,
  className,
}: PbCookiePolicyPrivacyChoicesPanelComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="cookie-policy"
      styleKey="privacy-choices-panel"
      index={3}
      accentColor={accentColor}
      className={className}
    />
  );
}
