import type { BlockComponentPlacement } from "#engine-links";

import type { AccordionItemAttrs } from "../AccordionItemDOMAttrs";
import type { GetAccordionItemPartsResult } from "../GetAccordionItemParts";

export interface InsertAccordionItemParams {
  blockComponentPlacement: BlockComponentPlacement;
  attrs: AccordionItemAttrs;
}

export type InsertAccordionItemResult = GetAccordionItemPartsResult;
