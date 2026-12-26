"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbBadgeSubscriptionReminderBadgeComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbBadgeSubscriptionReminderBadgeComponent({
  title = "Subscription Reminder Badge",
  label,
  accentColor,
  className,
}: PbBadgeSubscriptionReminderBadgeComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="badge"
      styleKey="subscription-reminder-badge"
      index={3}
      accentColor={accentColor}
      className={className}
    />
  );
}
