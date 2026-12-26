"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbInputsEmailSubmitComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbInputsEmailSubmitComponent({
  title = "Email Submit",
  label,
  accentColor,
  className,
}: PbInputsEmailSubmitComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="inputs"
      styleKey="email-submit"
      index={12}
      accentColor={accentColor}
      className={className}
    />
  );
}
