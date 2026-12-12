import { createSourcePlaceholder } from "#components/SourcePlaceholder";

import { insertBlockComponentLine } from "../../_Utilities";
import type { HandleSourcePlaceholderInsertionParams } from "./HandleSourcePlaceholderInsertion-types";

/*
 * Inserts a source placeholder at the selection, placing the caret after it and registering a snapshot boundary.
 * Returns a cleanup function.
 */
export const handleSourcePlaceholderInsertion = ({
  configPort,
  editorAPI,
  blockComponentPlacement,
}: HandleSourcePlaceholderInsertionParams) => {
  const unsubscribeInsert = configPort.onInsert(() => {
    const sourcePlaceholderLine = createSourcePlaceholder();

    insertBlockComponentLine({
      editorAPI,
      blockComponentPlacement,
      blockComponentLine: sourcePlaceholderLine,
    });
  });

  return () => {
    unsubscribeInsert();
  };
};
