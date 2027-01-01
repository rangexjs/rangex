import { createBlockComponentPlacement } from "#engine-links";

import type { ConfigureSeparatorParams } from "./ConfigureSeparator-types";
import { handleSeparatorPlacement } from "./HandleSeparatorPlacement";
import { handleSeparatorPlacementState } from "./HandleSeparatorPlacementState";
import { watchSeparatorHandles } from "./WatchSeparatorHandles";

/*
 * Wires up the separator feature: its insert availability, insertion, and a handle for every separator with its removal
 * and quick actions. Returns a cleanup function.
 */
export const configureSeparator = ({
  componentsStore,
  configPort,
  editorAPI,
  editorStore,
}: ConfigureSeparatorParams) => {
  const blockComponentPlacement = createBlockComponentPlacement({
    editorAPI,
    componentsStore,
  });

  const placementStateCleanup = handleSeparatorPlacementState({
    configPort,
    editorStore,
    blockComponentPlacement,
  });

  const insertionCleanup = handleSeparatorPlacement({
    configPort,
    editorAPI,
    blockComponentPlacement,
  });

  const handlesCleanup = watchSeparatorHandles({ configPort, editorAPI, editorStore });

  return () => {
    placementStateCleanup();
    insertionCleanup();
    handlesCleanup();
  };
};
