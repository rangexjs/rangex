import type { ContentFlowNode } from "@rangex/core";

import type { BlockComponentPlacement } from "#engine-links";

import type { GetTodoListPartsResult } from "../GetTodoListParts";

export interface WrapTodoListParams {
  blockComponentPlacement: BlockComponentPlacement;
  fromNode: ContentFlowNode;
  fromOffset: number;
  toNode: ContentFlowNode;
  toOffset: number;
}

export type WrapTodoListResult = GetTodoListPartsResult;
