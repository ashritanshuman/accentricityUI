"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbCardCourseCardComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbCardCourseCardComponent({
  title = "Course Card",
  label,
  accentColor,
  className,
}: PbCardCourseCardComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="card"
      styleKey="course-card"
      index={18}
      accentColor={accentColor}
      className={className}
    />
  );
}
