"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbCtaCallToActionWithEmailComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbCtaCallToActionWithEmailComponent({
  title = "Call to Action with Email",
  label,
  accentColor,
  className,
}: PbCtaCallToActionWithEmailComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="cta"
      styleKey="call-to-action-with-email"
      index={4}
      accentColor={accentColor}
      className={className}
    />
  );
}
