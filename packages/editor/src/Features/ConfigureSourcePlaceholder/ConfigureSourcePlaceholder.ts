import { createBlockComponentPlacement } from "#engine-links";

import { validatePartialSource, validateSource } from "./_Utilities";
import type { ConfigureSourcePlaceholderParams } from "./ConfigureSourcePlaceholder-types";
import { handleSourcePlaceholderInsertion } from "./HandleSourcePlaceholderInsertion";
import { handleSourcePlaceholderPlacementState } from "./HandleSourcePlaceholderPlacementState";
import { watchSourcePlaceholderHandles } from "./WatchSourcePlaceholderHandles";

/*
 * Wires up the source placeholder component: its insert availability, insertion, the validation of a source, and a
 * handle for every placeholder that replaces it with its source. Returns a cleanup function.
 */
export const configureSourcePlaceholder = ({
  componentsStore,
  configPort,
  editorAPI,
  editorStore,
}: ConfigureSourcePlaceholderParams) => {
  configPort.registerValidateSource((sourcePlacementParams) =>
    validateSource({ componentsStore, sourcePlacementParams }),
  );

  configPort.registerValidatePartialSource((sourcePartialPlacementParams) =>
    validatePartialSource({ componentsStore, sourcePartialPlacementParams }),
  );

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
