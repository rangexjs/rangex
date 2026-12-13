import { blockComponentLineRole, htmlLayoutRole, nestedEditableRole } from "@rangex/core";

import type {
  GetBlockQuotePartsParams,
  GetBlockQuotePartsResult,
} from "./GetBlockQuoteParts-types";

/*
 * Returns the block quote's parts: its line, the BlockComponentLine it's in, its block, the BlockComponent itself, its
 * blockquote, the `blockquote` HTMLLayout that must be its first child, and its nestedEditable, the multi-line editable
 * that must be the blockquote's first child.
 */
export const getBlockQuoteParts = ({
  blockComponent,
}: GetBlockQuotePartsParams): GetBlockQuotePartsResult => {
  const line = blockComponent.$$parentElement;

  if (line?.$$editorRole !== blockComponentLineRole) {
    throw new Error("BlockQuote must be in a BlockComponentLine.");
  }

  const [blockquote] = blockComponent.$$childNodes;

  if (
    !blockquote ||
    blockquote.$$editorRole !== htmlLayoutRole ||
    blockquote.$$localName !== "blockquote"
  ) {
    throw new Error("BlockQuote's first child must be the blockquote.");
  }

  const [nestedEditable] = blockquote.$$childNodes;

  if (nestedEditable?.$$editorRole !== nestedEditableRole) {
    throw new Error("Blockquote's first child must be the NestedEditable.");
  }

  return {
    line,
    block: blockComponent,
    blockquote,
    nestedEditable,
  };
};
