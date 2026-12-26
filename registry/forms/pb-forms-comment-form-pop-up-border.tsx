"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbFormsCommentFormPopUpBorderComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbFormsCommentFormPopUpBorderComponent({
  title = "Comment Form Pop-Up Border",
  label,
  accentColor,
  className,
}: PbFormsCommentFormPopUpBorderComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="forms"
      styleKey="comment-form-pop-up-border"
      index={16}
      accentColor={accentColor}
      className={className}
    />
  );
}
