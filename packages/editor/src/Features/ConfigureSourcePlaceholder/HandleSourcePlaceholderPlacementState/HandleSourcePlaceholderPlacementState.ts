import { componentsName } from "#constants";

import type { HandleSourcePlaceholderPlacementStateParams } from "./HandleSourcePlaceholderPlacementState-types";

/*
 * Binds the source placeholder's insert availability to the current selection and the editor content. Returns a cleanup
 * function.
 */
export const handleSourcePlaceholderPlacementState = ({
  configPort,
  editorStore,
  blockComponentPlacement,
}: HandleSourcePlaceholderPlacementStateParams) => {
  const canInsertCleanup = configPort.bindCanInsert({
    compute: () => {
      const canInsert = blockComponentPlacement.canInsertBySelection({
        scope: "nearest-multi-line",
        allowedComponents: [componentsName.sourcePlaceholder],
      });

      return canInsert;
    },
    sources: [editorStore.selection, editorStore.structureChange],
  });

  return () => {
    canInsertCleanup();
  };
};
