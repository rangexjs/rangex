import { blockComponentLineRole, htmlLayoutRole, listRole } from "@rangex/core";

import type { GetCodeBlockPartsParams, GetCodeBlockPartsResult } from "./GetCodeBlockParts-types";

/*
 * Returns the code block's parts: its line, the BlockComponentLine it's in, its block, the BlockComponent itself, its
 * pre, the `pre` HTMLLayout that must be its first child, its code, the `code` HTMLLayout that must be the pre's first
 * child, and its list, the List of its lines that must be the code's first child.
 */
export const getCodeBlockParts = ({
  blockComponent,
}: GetCodeBlockPartsParams): GetCodeBlockPartsResult => {
  const line = blockComponent.$$parentElement;

  if (line?.$$editorRole !== blockComponentLineRole) {
    throw new Error("CodeBlock must be in a BlockComponentLine.");
  }

  const [pre] = blockComponent.$$childNodes;

  if (!pre || pre.$$editorRole !== htmlLayoutRole || pre.$$localName !== "pre") {
    throw new Error("CodeBlock's first child must be the pre.");
  }

  const [code] = pre.$$childNodes;

  if (!code || code.$$editorRole !== htmlLayoutRole || code.$$localName !== "code") {
    throw new Error("Pre's first child must be the code.");
  }

  const [list] = code.$$childNodes;

  if (list?.$$editorRole !== listRole) {
    throw new Error("Code's first child must be the List.");
  }

  return {
    line,
    block: blockComponent,
    pre,
    code,
    list,
  };
};
