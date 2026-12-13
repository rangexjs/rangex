import type { ListLocalName } from "@rangex/core";

import type { BlockComponentPlacement } from "#engine-links";

import type { GetListPartsResult } from "../GetListParts";

export interface InsertListParams {
  blockComponentPlacement: BlockComponentPlacement;
  localName: ListLocalName;
}

export type InsertListResult = GetListPartsResult;
