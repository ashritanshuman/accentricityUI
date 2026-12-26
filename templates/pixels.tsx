"use client";

import React from "react";
import { WebsiteTemplateShell } from "@/components/templates/TemplateSections";
import { ALL_TEMPLATE_CONFIGS } from "@/data/template-configs";

export function PixelsTemplate() {
  const config = ALL_TEMPLATE_CONFIGS["pixels"];
  if (!config) return null;
  return <WebsiteTemplateShell config={config} />;
}
