import type { ContentFlowNode, ListLocalName } from "@rangex/core";

import type { BlockComponentPlacement } from "#engine-links";

import type { GetListPartsResult } from "../GetListParts";

export interface WrapListParams {
  blockComponentPlacement: BlockComponentPlacement;
  localName: ListLocalName;
  fromNode: ContentFlowNode;
  fromOffset: number;
  toNode: ContentFlowNode;
  toOffset: number;
}

export type WrapListResult = GetListPartsResult;
