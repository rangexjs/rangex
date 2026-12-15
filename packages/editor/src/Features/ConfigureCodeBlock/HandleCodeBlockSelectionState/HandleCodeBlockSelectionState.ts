import { componentsName } from "#constants";
import type { DerivedStateSource } from "#utilities";

import { handleSelectionContextChange } from "../../_Utilities";
import type { HandleCodeBlockSelectionStateParams } from "./HandleCodeBlockSelectionState-types";

/*
 * Binds whether the selection is inside a code block to the current selection and the editor content. Returns a
 * cleanup function.
 */
export const handleCodeBlockSelectionState = ({
  configPort,
  editorAPI,
  componentLookup,
}: HandleCodeBlockSelectionStateParams) => {
  const selectionContextSource: DerivedStateSource = {
    subscribe(callback) {
      const cleanup = handleSelectionContextChange({ editorAPI, onChange: callback });

      return cleanup;
    },
  };

  const isSelectionActiveCleanup = configPort.bindIsSelectionActive({
    compute: () => {
      const codeBlock = componentLookup.closestBySelection({
        components: [componentsName.codeBlock],
      });

      return codeBlock !== null;
    },
    sources: [selectionContextSource],
  });

  return () => {
    isSelectionActiveCleanup();
  };
};
