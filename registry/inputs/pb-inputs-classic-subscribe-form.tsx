"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbInputsClassicSubscribeFormComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbInputsClassicSubscribeFormComponent({
  title = "Classic Subscribe Form",
  label,
  accentColor,
  className,
}: PbInputsClassicSubscribeFormComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="inputs"
      styleKey="classic-subscribe-form"
      index={11}
      accentColor={accentColor}
      className={className}
    />
  );
}
