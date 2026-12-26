"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbMenuActionsMenuPopUpComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbMenuActionsMenuPopUpComponent({
  title = "Actions Menu Pop-Up",
  label,
  accentColor,
  className,
}: PbMenuActionsMenuPopUpComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="menu"
      styleKey="actions-menu-pop-up"
      index={2}
      accentColor={accentColor}
      className={className}
    />
  );
}
