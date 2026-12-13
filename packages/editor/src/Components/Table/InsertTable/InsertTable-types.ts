import type { BlockComponentPlacement } from "#engine-links";

import type { GetTablePartsResult } from "../GetTableParts";

export interface InsertTableParams {
  blockComponentPlacement: BlockComponentPlacement;
  rows: number;
  cols: number;
}

export type InsertTableResult = GetTablePartsResult;
