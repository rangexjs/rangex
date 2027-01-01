import { componentsName } from "#constants";
import { createBlockComponentPlacement, createComponentLookup } from "#engine-links";

import { handleComponentUnwrap } from "../_Utilities";
import type { ConfigureListParams } from "./ConfigureList-types";
import { handleListPlacement } from "./HandleListPlacement";
import { handleListPlacementState } from "./HandleListPlacementState";
import { handleListSelectionState } from "./HandleListSelectionState";
import { watchListHandles } from "./WatchListHandles";

/*
 * Wires up the list: toolbar button state, the selection's list type, insert/wrap placement, unwrap and a handle per
 * list. Returns a cleanup function.
 */
export const configureList = ({
  componentsStore,
  configPort,
  editorAPI,
  editorStore,
}: ConfigureListParams) => {
  const blockComponentPlacement = createBlockComponentPlacement({
    editorAPI,
    componentsStore,
  });

  const componentLookup = createComponentLookup({ editorAPI });

  const selectionStateCleanup = handleListSelectionState({
    configPort,
    editorAPI,
    editorStore,
    componentLookup,
  });

  const placementStateCleanup = handleListPlacementState({
    configPort,
    editorStore,
    blockComponentPlacement,
  });

  const unwrapCleanup = handleComponentUnwrap({
    port: configPort,
    editorAPI,
    getComponent: () => {
      const list = componentLookup.closestBySelection({
        components: [componentsName.list],
      });

      return list;
    },
  });

  const placementCleanup = handleListPlacement({
    configPort,
    editorAPI,
    blockComponentPlacement,
  });

  const handlesCleanup = watchListHandles({ configPort, editorAPI, editorStore });

  return () => {
    selectionStateCleanup();
    placementStateCleanup();
    unwrapCleanup();
    placementCleanup();
    handlesCleanup();
  };
};
