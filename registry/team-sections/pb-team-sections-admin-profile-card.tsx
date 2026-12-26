"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbTeamSectionsAdminProfileCardComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbTeamSectionsAdminProfileCardComponent({
  title = "Admin Profile Card",
  label,
  accentColor,
  className,
}: PbTeamSectionsAdminProfileCardComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="team-sections"
      styleKey="admin-profile-card"
      index={12}
      accentColor={accentColor}
      className={className}
    />
  );
}
