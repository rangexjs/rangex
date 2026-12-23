import type { GetCaretMenuQueryFn } from "../../../_Utilities";
import { canInsertTemplateVariable } from "../CanInsertTemplateVariable";

/*
 * Scans backward from the cursor to find a {{-triggered template variable query. Returns null
 * if the selection can't take a template variable, or {{ isn't found within the char limit.
 */
export const getTemplateVariableQuery: GetCaretMenuQueryFn = ({
  editorAPI,
  fromText,
  fromOffset,
}) => {
  if (!canInsertTemplateVariable({ editorAPI })) {
    return null;
  }

  const { plainTextScanner } = editorAPI.createPlainTextScanner({
    fromNode: fromText,
    fromOffset,
    direction: "backward",
  });

  const charLimit = 50;

  let i = 0;

  for (const { toText, toOffset, data } of plainTextScanner) {
    if (i++ >= charLimit) {
      return null;
    }

    if (!data.startsWith("{{")) {
      continue;
    }

    const query = data.slice(2);

    return { toText, toOffset, query };
  }

  return null;
};
