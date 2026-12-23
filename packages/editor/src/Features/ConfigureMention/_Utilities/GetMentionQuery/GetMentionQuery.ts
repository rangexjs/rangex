import type { GetCaretMenuQueryFn } from "../../../_Utilities";
import { canInsertMention } from "../CanInsertMention";

/*
 * Scans backward from the cursor to find an @-triggered mention query. Returns null if the
 * selection can't take a mention, or @ isn't found within the char limit.
 */
export const getMentionQuery: GetCaretMenuQueryFn = ({ editorAPI, fromText, fromOffset }) => {
  if (!canInsertMention({ editorAPI })) {
    return null;
  }

  const { plainTextScanner } = editorAPI.createPlainTextScanner({
    fromNode: fromText,
    fromOffset,
    direction: "backward",
  });

  // If the @ was not found in the first hundred chars, we stop scanning
  const charLimit = 100;

  let i = 0;

  for (const { toText, toOffset, data } of plainTextScanner) {
    if (i++ >= charLimit) {
      return null;
    }

    if (!data.startsWith("@")) {
      continue;
    }

    const query = data.slice(1);

    return { toText, toOffset, query };
  }

  return null;
};
