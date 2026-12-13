import { getLineBlockComponent } from "../../_Utilities";
import { createCodeBlock } from "../CreateCodeBlock";
import { getCodeBlockParts } from "../GetCodeBlockParts";
import type { WrapCodeBlockParams, WrapCodeBlockResult } from "./WrapCodeBlock-types";

/*
 * Wraps the lines of the given range into a new code block, one code line each, and returns its parts. The
 * language and theme must be valid (see validateCodeBlockPlacement).
 */
export const wrapCodeBlock = ({
  blockComponentPlacement,
  language,
  theme,
  fromNode,
  fromOffset,
  toNode,
  toOffset,
}: WrapCodeBlockParams): WrapCodeBlockResult => {
  const codeBlockLine = createCodeBlock({ language, theme });
  const blockComponent = getLineBlockComponent({ blockComponentLine: codeBlockLine });

  const codeBlockParts = getCodeBlockParts({ blockComponent });

  blockComponentPlacement.wrap({
    fromNode,
    fromOffset,
    toNode,
    toOffset,
    blockComponentLine: codeBlockLine,
    target: codeBlockParts.list,
  });

  return codeBlockParts;
};
