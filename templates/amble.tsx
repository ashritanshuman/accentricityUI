"use client";

import React from "react";
import { WebsiteTemplateShell } from "@/components/templates/TemplateSections";
import { ALL_TEMPLATE_CONFIGS } from "@/data/template-configs";

export function AmbleTemplate() {
  const config = ALL_TEMPLATE_CONFIGS["amble"];
  if (!config) return null;
  return <WebsiteTemplateShell config={config} />;
}
