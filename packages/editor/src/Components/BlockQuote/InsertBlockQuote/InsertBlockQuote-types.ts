import type { BlockComponentPlacement } from "#engine-links";

import type { GetBlockQuotePartsResult } from "../GetBlockQuoteParts";

export interface InsertBlockQuoteParams {
  blockComponentPlacement: BlockComponentPlacement;
}

export type InsertBlockQuoteResult = GetBlockQuotePartsResult;
