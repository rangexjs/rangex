import { componentsName } from "#constants";
import { createBlockComponentPlacement, createComponentLookup } from "#engine-links";

import { handleComponentUnwrap } from "../_Utilities";
import type { ConfigureTableParams } from "./ConfigureTable-types";
import { handleTableContextMenuTriggers } from "./HandleTableContextMenuTriggers";
import { handleTableInsertion } from "./HandleTableInsertion";
import { handleTablePlacementState } from "./HandleTablePlacementState";
import { handleTableSelectionState } from "./HandleTableSelectionState";
import { watchTableHandles } from "./WatchTableHandles";

/*
 * Wires up the table: toolbar button state, insertion, unwrap and a handle per table with its elements and context menu
 * triggers. Returns a cleanup function.
 */
export const configureTable = ({
  componentsStore,
  configPort,
  editorAPI,
  editorStore,
}: ConfigureTableParams) => {
  const blockComponentPlacement = createBlockComponentPlacement({
    editorAPI,
    componentsStore,
  });

  const componentLookup = createComponentLookup({ editorAPI });

  const selectionStateCleanup = handleTableSelectionState({
    configPort,
    editorStore,
    componentLookup,
  });

  const placementStateCleanup = handleTablePlacementState({
    configPort,
    editorStore,
    blockComponentPlacement,
  });

  const unwrapCleanup = handleComponentUnwrap({
    port: configPort,
    editorAPI,
    getComponent: () => {
      const table = componentLookup.closestBySelection({
        components: [componentsName.table],
      });

      return table;
    },
  });

  const tableInsertionCleanup = handleTableInsertion({
    configPort,
    editorAPI,
    blockComponentPlacement,
  });

  const tableHandles = watchTableHandles({ configPort, editorAPI, editorStore });

  const contextMenuTriggersCleanup = handleTableContextMenuTriggers({
    editorAPI,
    editorStore,
    tableHandles,
  });

  return () => {
    selectionStateCleanup();
    placementStateCleanup();
    unwrapCleanup();
    tableInsertionCleanup();
    contextMenuTriggersCleanup();
    tableHandles.cleanup();
  };
};
