"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbModalPopUpConfirmationModalComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbModalPopUpConfirmationModalComponent({
  title = "Pop-Up Confirmation Modal",
  label,
  accentColor,
  className,
}: PbModalPopUpConfirmationModalComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="modal"
      styleKey="pop-up-confirmation-modal"
      index={5}
      accentColor={accentColor}
      className={className}
    />
  );
}
