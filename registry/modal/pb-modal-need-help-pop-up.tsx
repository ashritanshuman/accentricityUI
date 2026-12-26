"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbModalNeedHelpPopUpComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbModalNeedHelpPopUpComponent({
  title = "Need Help Pop Up",
  label,
  accentColor,
  className,
}: PbModalNeedHelpPopUpComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="modal"
      styleKey="need-help-pop-up"
      index={1}
      accentColor={accentColor}
      className={className}
    />
  );
}
