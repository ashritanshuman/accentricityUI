import React from "react";
import type { AnyRegistryComponent } from "./registry";
import type { PrebuiltComponentViewProps } from "@/components/prebuilt/PrebuiltComponentView";
import { PREBUILT_EXPANSION_ITEMS } from "@/data/prebuilt-expansion-items";

let viewPromise: Promise<React.ComponentType<PrebuiltComponentViewProps>> | null = null;
function loadPrebuiltView() {
  if (!viewPromise) {
    viewPromise = import("@/components/prebuilt/PrebuiltComponentView").then(
      (m) => m.PrebuiltComponentView,
    );
  }
  return viewPromise;
}

const perCatCount: Record<string, number> = {};

export const PREBUILT_EXPANSION_LOADERS: Record<string, () => Promise<AnyRegistryComponent>> =
  Object.fromEntries(
    PREBUILT_EXPANSION_ITEMS.map((meta) => {
      perCatCount[meta.category] = (perCatCount[meta.category] ?? 0) + 1;
      const idx = perCatCount[meta.category];
      const loader = async (): Promise<AnyRegistryComponent> => {
        const View = await loadPrebuiltView();
        const BoundPrebuiltComponent: AnyRegistryComponent = (props) => (
          <View
            title={meta.name}
            category={meta.category}
            styleKey={meta.slug}
            index={idx}
            {...props}
          />
        );
        BoundPrebuiltComponent.displayName = meta.exportName;
        return BoundPrebuiltComponent;
      };
      return [meta.slug, loader];
    }),
  );
