import type { BlockComponentPlacement } from "#engine-links";

import type { GetTodoListPartsResult } from "../GetTodoListParts";

export interface InsertTodoListParams {
  blockComponentPlacement: BlockComponentPlacement;
}

export type InsertTodoListResult = GetTodoListPartsResult;
