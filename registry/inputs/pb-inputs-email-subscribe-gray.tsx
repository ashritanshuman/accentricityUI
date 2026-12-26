"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbInputsEmailSubscribeGrayComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbInputsEmailSubscribeGrayComponent({
  title = "Email Subscribe (Gray)",
  label,
  accentColor,
  className,
}: PbInputsEmailSubscribeGrayComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="inputs"
      styleKey="email-subscribe-gray"
      index={10}
      accentColor={accentColor}
      className={className}
    />
  );
}
