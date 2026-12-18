import { componentsName } from "#constants";

import type { HandleTablePlacementStateParams } from "./HandleTablePlacementState-types";

/*
 * Binds the table's insert availability to the current selection and the editor content. Returns a cleanup function.
 */
export const handleTablePlacementState = ({
  configPort,
  editorStore,
  blockComponentPlacement,
}: HandleTablePlacementStateParams) => {
  const canInsertCleanup = configPort.bindCanInsert({
    compute: () => {
      const canInsert = blockComponentPlacement.canInsertBySelection({
        scope: "nearest-multi-line",
        allowedComponents: [componentsName.table],
      });

      return canInsert;
    },
    sources: [editorStore.selection, editorStore.structureChange],
  });

  return () => {
    canInsertCleanup();
  };
};
