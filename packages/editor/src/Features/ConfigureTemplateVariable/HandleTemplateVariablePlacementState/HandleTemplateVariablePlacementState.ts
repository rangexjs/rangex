import { canInsertTemplateVariable } from "../_Utilities";
import type { HandleTemplateVariablePlacementStateParams } from "./HandleTemplateVariablePlacementState-types";

/*
 * Binds the template variable's insert availability to the current selection and the editor content. Returns a cleanup
 * function.
 */
export const handleTemplateVariablePlacementState = ({
  configPort,
  editorAPI,
  editorStore,
}: HandleTemplateVariablePlacementStateParams) => {
  const canInsertCleanup = configPort.bindCanInsert({
    compute: () => {
      const selection = editorAPI.getEditorSelection();
      const { fromText } = selection.getBoundaryPoints();

      const canInsert = canInsertTemplateVariable({ fromText });

      return canInsert;
    },
    sources: [editorStore.selection, editorStore.structureChange],
  });

  return () => {
    canInsertCleanup();
  };
};
