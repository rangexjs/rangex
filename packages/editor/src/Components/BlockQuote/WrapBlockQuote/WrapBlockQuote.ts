import { getLineBlockComponent } from "../../_Utilities";
import { createBlockQuote } from "../CreateBlockQuote";
import { getBlockQuoteParts } from "../GetBlockQuoteParts";
import type { WrapBlockQuoteParams, WrapBlockQuoteResult } from "./WrapBlockQuote-types";

/*
 * Wraps the lines of the given range into a new block quote's editable, and returns its parts.
 */
export const wrapBlockQuote = ({
  blockComponentPlacement,
  fromNode,
  fromOffset,
  toNode,
  toOffset,
}: WrapBlockQuoteParams): WrapBlockQuoteResult => {
  const blockQuoteLine = createBlockQuote({});
  const blockComponent = getLineBlockComponent({ blockComponentLine: blockQuoteLine });

  const blockQuoteParts = getBlockQuoteParts({ blockComponent });

  blockComponentPlacement.wrap({
    fromNode,
    fromOffset,
    toNode,
    toOffset,
    blockComponentLine: blockQuoteLine,
    target: blockQuoteParts.nestedEditable,
  });

  return blockQuoteParts;
};
