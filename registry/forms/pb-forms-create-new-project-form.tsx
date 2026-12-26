"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbFormsCreateNewProjectFormComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbFormsCreateNewProjectFormComponent({
  title = "Create New Project Form",
  label,
  accentColor,
  className,
}: PbFormsCreateNewProjectFormComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="forms"
      styleKey="create-new-project-form"
      index={6}
      accentColor={accentColor}
      className={className}
    />
  );
}
