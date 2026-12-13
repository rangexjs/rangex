import { getLineBlockComponent } from "../../_Utilities";
import { createBlockQuote } from "../CreateBlockQuote";
import { getBlockQuoteParts } from "../GetBlockQuoteParts";
import type { InsertBlockQuoteParams, InsertBlockQuoteResult } from "./InsertBlockQuote-types";

/*
 * Inserts a block quote holding an empty line at the selection, in place of an empty ContentLine, and returns its parts.
 */
export const insertBlockQuote = ({
  blockComponentPlacement,
}: InsertBlockQuoteParams): InsertBlockQuoteResult => {
  const blockQuoteLine = createBlockQuote({});
  const blockComponent = getLineBlockComponent({ blockComponentLine: blockQuoteLine });

  blockComponentPlacement.insertBySelection({
    lines: [blockQuoteLine],
    shouldReplaceContentLineIfEmpty: true,
  });

  const blockQuoteParts = getBlockQuoteParts({ blockComponent });

  return blockQuoteParts;
};
