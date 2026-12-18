import { getLinkPlacementMode } from "../_Utilities";
import type { HandleLinkPlacementStateParams } from "./HandleLinkPlacementState-types";

/*
 * Binds the link's insert availability to the current selection and the editor content. Returns a cleanup function.
 */
export const handleLinkPlacementState = ({
  configPort,
  editorAPI,
  editorStore,
}: HandleLinkPlacementStateParams) => {
  const canInsertCleanup = configPort.bindCanInsert({
    compute: () => {
      const mode = getLinkPlacementMode({ editorAPI });
      const canInsert = mode !== null;

      return canInsert;
    },
    sources: [editorStore.selection, editorStore.structureChange],
  });

  return () => {
    canInsertCleanup();
  };
};
