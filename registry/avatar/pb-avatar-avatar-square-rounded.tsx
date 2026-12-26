"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbAvatarAvatarSquareRoundedComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbAvatarAvatarSquareRoundedComponent({
  title = "Avatar Square Rounded",
  label,
  accentColor,
  className,
}: PbAvatarAvatarSquareRoundedComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="avatar"
      styleKey="avatar-square-rounded"
      index={10}
      accentColor={accentColor}
      className={className}
    />
  );
}
