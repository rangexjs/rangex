import type { BlockComponentPlacement } from "#engine-links";

import type { GetSourcePlaceholderPartsResult } from "../GetSourcePlaceholderParts";

export interface InsertSourcePlaceholderParams {
  blockComponentPlacement: BlockComponentPlacement;
}

export type InsertSourcePlaceholderResult = GetSourcePlaceholderPartsResult;
