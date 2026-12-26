"use client";

import React from "react";
import { WebsiteTemplateShell } from "@/components/templates/TemplateSections";
import { ALL_TEMPLATE_CONFIGS } from "@/data/template-configs";

export function MappleTemplate() {
  const config = ALL_TEMPLATE_CONFIGS["mapple"];
  if (!config) return null;
  return <WebsiteTemplateShell config={config} />;
}
