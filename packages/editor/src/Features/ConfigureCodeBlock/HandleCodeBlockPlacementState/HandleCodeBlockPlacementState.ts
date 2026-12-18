import { componentsName } from "#constants";

import type { HandleCodeBlockPlacementStateParams } from "./HandleCodeBlockPlacementState-types";

/*
 * Binds the code block's insert/wrap availability to the current selection and the editor content. Returns a cleanup
 * function.
 */
export const handleCodeBlockPlacementState = ({
  configPort,
  editorStore,
  blockComponentPlacement,
}: HandleCodeBlockPlacementStateParams) => {
  const canInsertCleanup = configPort.bindCanInsert({
    compute: () => {
      const canInsert = blockComponentPlacement.canInsertBySelection({
        scope: "nearest-multi-line",
        allowedComponents: [componentsName.codeBlock],
      });

      return canInsert;
    },
    sources: [editorStore.selection, editorStore.structureChange],
  });

  const canWrapCleanup = configPort.bindCanWrap({
    compute: () => {
      const canWrap = blockComponentPlacement.canWrapBySelection({
        scope: "nearest-multi-line",
        allowedComponents: [componentsName.codeBlock],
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
