"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbModalSubscribeCardComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbModalSubscribeCardComponent({
  title = "Subscribe Card",
  label,
  accentColor,
  className,
}: PbModalSubscribeCardComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="modal"
      styleKey="subscribe-card"
      index={3}
      accentColor={accentColor}
      className={className}
    />
  );
}
