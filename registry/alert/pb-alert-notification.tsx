"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbAlertNotificationComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbAlertNotificationComponent({
  title = "Notification",
  label,
  accentColor,
  className,
}: PbAlertNotificationComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="alert"
      styleKey="notification"
      index={7}
      accentColor={accentColor}
      className={className}
    />
  );
}
