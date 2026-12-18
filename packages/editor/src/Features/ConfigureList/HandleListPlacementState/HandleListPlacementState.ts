import { componentsName } from "#constants";

import type { HandleListPlacementStateParams } from "./HandleListPlacementState-types";

/*
 * Binds the list's insert/wrap availability to the current selection and the editor content. Returns a cleanup
 * function.
 */
export const handleListPlacementState = ({
  configPort,
  editorStore,
  blockComponentPlacement,
}: HandleListPlacementStateParams) => {
  const canInsertCleanup = configPort.bindCanInsert({
    compute: () => {
      const canInsert = blockComponentPlacement.canInsertBySelection({
        scope: "nearest-multi-line",
        allowedComponents: [componentsName.list],
      });

      return canInsert;
    },
    sources: [editorStore.selection, editorStore.structureChange],
  });

  const canWrapCleanup = configPort.bindCanWrap({
    compute: () => {
      const canWrap = blockComponentPlacement.canWrapBySelection({
        scope: "nearest-multi-line",
        allowedComponents: [componentsName.list],
      });

      return canWrap;
    },
    sources: [editorStore.selection, editorStore.structureChange],
  });

  return () => {
    canInsertCleanup();
    canWrapCleanup();
  };
};
