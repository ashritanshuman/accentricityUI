"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbFormsCommentFormPopUpFilledComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbFormsCommentFormPopUpFilledComponent({
  title = "Comment Form Pop-Up Filled",
  label,
  accentColor,
  className,
}: PbFormsCommentFormPopUpFilledComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="forms"
      styleKey="comment-form-pop-up-filled"
      index={9}
      accentColor={accentColor}
      className={className}
    />
  );
}
