import { createBlockComponentPlacement } from "#engine-links";

import type { ConfigureSourcePlaceholderParams } from "./ConfigureSourcePlaceholder-types";
import { handleSourcePlaceholderInsertion } from "./HandleSourcePlaceholderInsertion";
import { handleSourcePlaceholderPlacementState } from "./HandleSourcePlaceholderPlacementState";
import { watchSourcePlaceholderHandles } from "./WatchSourcePlaceholderHandles";

/*
 * Wires up the source placeholder component: its insert availability, insertion, and a handle for every placeholder
 * that resolves it to its final source. Returns a cleanup function.
 */
export const configureSourcePlaceholder = ({
  componentsStore,
  configPort,
  editorAPI,
  editorStore,
}: ConfigureSourcePlaceholderParams) => {
  const blockComponentPlacement = createBlockComponentPlacement({
    editorAPI,
    componentsStore,
  });

  const placementStateCleanup = handleSourcePlaceholderPlacementState({
    configPort,
    editorStore,
    blockComponentPlacement,
  });

  const insertionCleanup = handleSourcePlaceholderInsertion({
    configPort,
    editorAPI,
    blockComponentPlacement,
  });

  const watchCleanup = watchSourcePlaceholderHandles({
    componentsStore,
    configPort,
    editorAPI,
    blockComponentPlacement,
  });

  return () => {
    placementStateCleanup();
    insertionCleanup();
    watchCleanup();
  };
};
