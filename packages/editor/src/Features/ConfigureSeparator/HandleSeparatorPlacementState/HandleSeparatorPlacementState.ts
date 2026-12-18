import { componentsName } from "#constants";

import type { HandleSeparatorPlacementStateParams } from "./HandleSeparatorPlacementState-types";

/*
 * Binds the separator's insert availability to the current selection and the editor content. Returns a cleanup
 * function.
 */
export const handleSeparatorPlacementState = ({
  configPort,
  editorStore,
  blockComponentPlacement,
}: HandleSeparatorPlacementStateParams) => {
  const canInsertCleanup = configPort.bindCanInsert({
    compute: () => {
      const canInsert = blockComponentPlacement.canInsertBySelection({
        scope: "nearest-multi-line",
        allowedComponents: [componentsName.separator],
      });

      return canInsert;
    },
    sources: [editorStore.selection, editorStore.structureChange],
  });

  return () => {
    canInsertCleanup();
  };
};
