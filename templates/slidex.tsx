"use client";

import React from "react";
import { WebsiteTemplateShell } from "@/components/templates/TemplateSections";
import { ALL_TEMPLATE_CONFIGS } from "@/data/template-configs";

export function SlideXTemplate() {
  const config = ALL_TEMPLATE_CONFIGS["slidex"];
  if (!config) return null;
  return <WebsiteTemplateShell config={config} />;
}
