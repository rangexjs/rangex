import { componentsName } from "#constants";

import type { HandleLinkSelectionStateParams } from "./HandleLinkSelectionState-types";

/*
 * Binds whether the whole selection is inside a link to the current selection and the editor content. Returns a cleanup
 * function.
 */
export const handleLinkSelectionState = ({
  configPort,
  editorStore,
  componentLookup,
}: HandleLinkSelectionStateParams) => {
  const selectionActiveCleanup = configPort.bindSelectionActive({
    compute: () => {
      const link = componentLookup.closestBySelection({ components: [componentsName.link] });
      const selectionActive = link !== null;

      return selectionActive;
    },
    sources: [editorStore.selection, editorStore.structureChange],
  });

  return () => {
    selectionActiveCleanup();
  };
};
