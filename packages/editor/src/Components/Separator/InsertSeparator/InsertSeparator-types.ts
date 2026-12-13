import type { BlockComponentPlacement } from "#engine-links";

import type { GetSeparatorPartsResult } from "../GetSeparatorParts";

export interface InsertSeparatorParams {
  blockComponentPlacement: BlockComponentPlacement;
}

export type InsertSeparatorResult = GetSeparatorPartsResult;
