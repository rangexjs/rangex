import type { ContentFlowNode } from "@rangex/core";

import type { BlockComponentPlacement } from "#engine-links";

import type { AccordionItemAttrs } from "../AccordionItemDOMAttrs";
import type { GetAccordionItemPartsResult } from "../GetAccordionItemParts";

export interface WrapAccordionItemParams {
  blockComponentPlacement: BlockComponentPlacement;
  attrs: AccordionItemAttrs;
  fromNode: ContentFlowNode;
  fromOffset: number;
  toNode: ContentFlowNode;
  toOffset: number;
}

export type WrapAccordionItemResult = GetAccordionItemPartsResult;
