import { getLineBlockComponent } from "../../_Utilities";
import { createCodeBlock } from "../CreateCodeBlock";
import { getCodeBlockParts } from "../GetCodeBlockParts";
import type { InsertCodeBlockParams, InsertCodeBlockResult } from "./InsertCodeBlock-types";

/*
 * Inserts a code block holding an empty line at the selection, in place of an empty ContentLine, and returns its parts.
 * The language and theme must be valid (see validateCodeBlockPlacement).
 */
export const insertCodeBlock = ({
  blockComponentPlacement,
  language,
  theme,
}: InsertCodeBlockParams): InsertCodeBlockResult => {
  const codeBlockLine = createCodeBlock({ language, theme });
  const blockComponent = getLineBlockComponent({ blockComponentLine: codeBlockLine });

  blockComponentPlacement.insertBySelection({
    lines: [codeBlockLine],
    shouldReplaceContentLineIfEmpty: true,
  });

  const codeBlockParts = getCodeBlockParts({ blockComponent });

  return codeBlockParts;
};
