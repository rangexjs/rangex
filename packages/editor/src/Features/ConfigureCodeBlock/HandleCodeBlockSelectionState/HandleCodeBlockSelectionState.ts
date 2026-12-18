import { componentsName } from "#constants";

import type { HandleCodeBlockSelectionStateParams } from "./HandleCodeBlockSelectionState-types";

/*
 * Binds whether the selection is inside a code block to the current selection and the editor content. Returns a
 * cleanup function.
 */
export const handleCodeBlockSelectionState = ({
  configPort,
  editorStore,
  componentLookup,
}: HandleCodeBlockSelectionStateParams) => {
  const selectionActiveCleanup = configPort.bindSelectionActive({
    compute: () => {
      const codeBlock = componentLookup.closestBySelection({
        components: [componentsName.codeBlock],
      });

      return codeBlock !== null;
    },
    sources: [editorStore.selection, editorStore.structureChange],
  });

  return () => {
    selectionActiveCleanup();
  };
};
