import type { ContentFlowNode } from "@rangex/core";

import type { BlockComponentPlacement } from "#engine-links";

import type { GetBlockQuotePartsResult } from "../GetBlockQuoteParts";

export interface WrapBlockQuoteParams {
  blockComponentPlacement: BlockComponentPlacement;
  fromNode: ContentFlowNode;
  fromOffset: number;
  toNode: ContentFlowNode;
  toOffset: number;
}

export type WrapBlockQuoteResult = GetBlockQuotePartsResult;
