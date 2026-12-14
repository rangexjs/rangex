import { componentsName } from "#constants";
import type { DerivedStateSource } from "#utilities";

import { handleSelectionContextChange } from "../../_Utilities";
import type { HandleCodeBlockPlacementStateParams } from "./HandleCodeBlockPlacementState-types";

/*
 * Binds the code block's insert/wrap availability to the current selection and the editor content. Returns a cleanup
 * function.
 */
export const handleCodeBlockPlacementState = ({
  configPort,
  editorAPI,
  blockComponentPlacement,
}: HandleCodeBlockPlacementStateParams) => {
  const selectionContextSource: DerivedStateSource = {
    subscribe(callback) {
      const cleanup = handleSelectionContextChange({ editorAPI, onChange: callback });

      return cleanup;
    },
  };

  const canInsertCleanup = configPort.bindCanInsert({
    compute: () => {
      const canInsert = blockComponentPlacement.canInsertBySelection({
        scope: "nearest-multi-line",
        allowedComponents: [componentsName.codeBlock],
      });

      return canInsert;
    },
    sources: [selectionContextSource],
  });

  const canWrapCleanup = configPort.bindCanWrap({
    compute: () => {
      const canWrap = blockComponentPlacement.canWrapBySelection({
        scope: "nearest-multi-line",
        allowedComponents: [componentsName.codeBlock],
      });

      return canWrap;
    },
    sources: [selectionContextSource],
  });

  return () => {
    canInsertCleanup();
    canWrapCleanup();
  };
};
