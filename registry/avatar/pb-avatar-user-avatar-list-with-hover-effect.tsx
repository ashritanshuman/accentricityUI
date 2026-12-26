"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbAvatarUserAvatarListWithHoverEffectComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbAvatarUserAvatarListWithHoverEffectComponent({
  title = "User Avatar List with Hover Effect",
  label,
  accentColor,
  className,
}: PbAvatarUserAvatarListWithHoverEffectComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="avatar"
      styleKey="user-avatar-list-with-hover-effect"
      index={6}
      accentColor={accentColor}
      className={className}
    />
  );
}
