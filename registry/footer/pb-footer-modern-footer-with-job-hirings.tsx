"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbFooterModernFooterWithJobHiringsComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbFooterModernFooterWithJobHiringsComponent({
  title = "Modern Footer with Job Hirings",
  label,
  accentColor,
  className,
}: PbFooterModernFooterWithJobHiringsComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="footer"
      styleKey="modern-footer-with-job-hirings"
      index={22}
      accentColor={accentColor}
      className={className}
    />
  );
}
