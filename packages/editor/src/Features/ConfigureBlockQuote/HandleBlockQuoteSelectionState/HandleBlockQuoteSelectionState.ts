import { componentsName } from "#constants";

import type { HandleBlockQuoteSelectionStateParams } from "./HandleBlockQuoteSelectionState-types";

/*
 * Binds whether the selection is inside a block quote to the current selection and the editor content. Returns a
 * cleanup function.
 */
export const handleBlockQuoteSelectionState = ({
  configPort,
  editorStore,
  componentLookup,
}: HandleBlockQuoteSelectionStateParams) => {
  const selectionActiveCleanup = configPort.bindSelectionActive({
    compute: () => {
      const blockQuote = componentLookup.closestBySelection({
        components: [componentsName.blockQuote],
      });
      const selectionActive = blockQuote !== null;

      return selectionActive;
    },
    sources: [editorStore.selection, editorStore.structureChange],
  });

  return () => {
    selectionActiveCleanup();
  };
};
