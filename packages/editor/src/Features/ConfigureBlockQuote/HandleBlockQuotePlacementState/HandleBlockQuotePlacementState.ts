import { componentsName } from "#constants";

import type { HandleBlockQuotePlacementStateParams } from "./HandleBlockQuotePlacementState-types";

/*
 * Binds the block quote's insert/wrap availability to the current selection and the editor content. Returns a cleanup
 * function.
 */
export const handleBlockQuotePlacementState = ({
  configPort,
  editorStore,
  blockComponentPlacement,
}: HandleBlockQuotePlacementStateParams) => {
  const canInsertCleanup = configPort.bindCanInsert({
    compute: () => {
      const canInsert = blockComponentPlacement.canInsertBySelection({
        scope: "nearest-multi-line",
        allowedComponents: [componentsName.blockQuote],
      });

      return canInsert;
    },
    sources: [editorStore.selection, editorStore.structureChange],
  });

  const canWrapCleanup = configPort.bindCanWrap({
    compute: () => {
      const canWrap = blockComponentPlacement.canWrapBySelection({
        scope: "nearest-multi-line",
        allowedComponents: [componentsName.blockQuote],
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
