import type { ContentFlowNode } from "@rangex/core";

import type { BlockComponentPlacement } from "#engine-links";

import type { CodeBlockTheme } from "../CodeBlockStorage";
import type { GetCodeBlockPartsResult } from "../GetCodeBlockParts";

export interface WrapCodeBlockParams {
  blockComponentPlacement: BlockComponentPlacement;
  language: string | null;
  theme: CodeBlockTheme | null;
  fromNode: ContentFlowNode;
  fromOffset: number;
  toNode: ContentFlowNode;
  toOffset: number;
}

export type WrapCodeBlockResult = GetCodeBlockPartsResult;
