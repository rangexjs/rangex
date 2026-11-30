import type { GetRootPlainTextParams } from "./PlainText-types";

/*
 * Returns the plain text of the whole editor, with its lines joined by "\n".
 */
export const getRootPlainText = ({ editorAPI }: GetRootPlainTextParams) => {
  const { rootEditable } = editorAPI;

  const text = editorAPI.getPlainText({
    fromNode: rootEditable,
    fromOffset: 0,
    toNode: rootEditable,
    toOffset: rootEditable.$$childNodes.length,
  });

  return text;
};
