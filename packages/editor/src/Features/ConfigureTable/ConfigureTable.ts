import { validateTableParams, validateTablePartialParams } from "#components/Table";
import { componentsName } from "#constants";
import { createBlockComponentPlacement, createComponentLookup } from "#engine-links";

import { handleComponentUnwrap } from "../_Utilities";
import type { ConfigureTableParams } from "./ConfigureTable-types";
import { handleTableInsertion } from "./HandleTableInsertion";
import { handleTablePlacementState } from "./HandleTablePlacementState";
import { handleTableSelectionState } from "./HandleTableSelectionState";
import { watchTableHandles } from "./WatchTableHandles";

/*
 * Wires up the table: the params' validation, toolbar button state, insertion, unwrap and a handle per table with its
 * elements. Returns a cleanup function.
 */
export const configureTable = ({
  componentsStore,
  configPort,
  editorAPI,
  editorStore,
}: ConfigureTableParams) => {
  const { limits } = configPort;

  configPort.registerValidate(({ row, column }) => validateTableParams({ row, column, limits }));

  configPort.registerValidatePartial(({ row, column }) =>
    validateTablePartialParams({ row, column, limits }),
  );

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

  const handlesCleanup = watchTableHandles({ configPort, editorAPI, editorStore });

  return () => {
    selectionStateCleanup();
    placementStateCleanup();
    unwrapCleanup();
    tableInsertionCleanup();
    handlesCleanup();
  };
};
