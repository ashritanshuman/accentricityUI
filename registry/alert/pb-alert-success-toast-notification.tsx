"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbAlertSuccessToastNotificationComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbAlertSuccessToastNotificationComponent({
  title = "Success Toast Notification",
  label,
  accentColor,
  className,
}: PbAlertSuccessToastNotificationComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="alert"
      styleKey="success-toast-notification"
      index={5}
      accentColor={accentColor}
      className={className}
    />
  );
}
