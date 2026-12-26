"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbAlertDiscussionArchivedNotificationComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbAlertDiscussionArchivedNotificationComponent({
  title = "Discussion Archived Notification",
  label,
  accentColor,
  className,
}: PbAlertDiscussionArchivedNotificationComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="alert"
      styleKey="discussion-archived-notification"
      index={9}
      accentColor={accentColor}
      className={className}
    />
  );
}
