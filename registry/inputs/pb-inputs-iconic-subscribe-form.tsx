"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbInputsIconicSubscribeFormComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbInputsIconicSubscribeFormComponent({
  title = "Iconic Subscribe Form",
  label,
  accentColor,
  className,
}: PbInputsIconicSubscribeFormComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="inputs"
      styleKey="iconic-subscribe-form"
      index={13}
      accentColor={accentColor}
      className={className}
    />
  );
}
