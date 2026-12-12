import type { HasComponentsParams, HasComponentsResult } from "./HasComponents-types";

/*
 * Whether the editor has every given block component (it's in the SnapshotSchema's components). A component it
 * doesn't have can't be offered, however the engine would place it.
 */
export const hasComponents = ({
  componentsStore,
  allowedComponents,
}: HasComponentsParams): HasComponentsResult => {
  const hasEvery = allowedComponents.every((componentName) => componentsStore.has(componentName));

  return hasEvery;
};
