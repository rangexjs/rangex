import { componentsName } from "#constants";

import type { HandleTableSelectionStateParams } from "./HandleTableSelectionState-types";

/*
 * Binds whether the selection is inside a table to the current selection and the editor content. Returns a
 * cleanup function.
 */
export const handleTableSelectionState = ({
  configPort,
  editorStore,
  componentLookup,
}: HandleTableSelectionStateParams) => {
  const selectionActiveCleanup = configPort.bindSelectionActive({
    compute: () => {
      const table = componentLookup.closestBySelection({
        components: [componentsName.table],
      });
      const selectionActive = table !== null;

      return selectionActive;
    },
    sources: [editorStore.selection, editorStore.structureChange],
  });

  return () => {
    selectionActiveCleanup();
  };
};
