"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbAvatarUserAvatarListWithPopupEffectComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbAvatarUserAvatarListWithPopupEffectComponent({
  title = "User Avatar List with Popup Effect",
  label,
  accentColor,
  className,
}: PbAvatarUserAvatarListWithPopupEffectComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="avatar"
      styleKey="user-avatar-list-with-popup-effect"
      index={5}
      accentColor={accentColor}
      className={className}
    />
  );
}
