import { getLineBlockComponent } from "../../_Utilities";
import { createAccordionItem } from "../CreateAccordionItem";
import { getAccordionItemParts } from "../GetAccordionItemParts";
import type { WrapAccordionItemParams, WrapAccordionItemResult } from "./WrapAccordionItem-types";

/*
 * Wraps the lines of the given range into a new AccordionItem's body, and returns its parts. The attributes must be
 * valid (see validateAccordionItemPlacement).
 */
export const wrapAccordionItem = ({
  blockComponentPlacement,
  attrs,
  fromNode,
  fromOffset,
  toNode,
  toOffset,
}: WrapAccordionItemParams): WrapAccordionItemResult => {
  const accordionItemLine = createAccordionItem({ attrs });
  const blockComponent = getLineBlockComponent({ blockComponentLine: accordionItemLine });

  const accordionItemParts = getAccordionItemParts({ blockComponent });

  blockComponentPlacement.wrap({
    fromNode,
    fromOffset,
    toNode,
    toOffset,
    blockComponentLine: accordionItemLine,
    target: accordionItemParts.bodyNestedEditable,
  });

  return accordionItemParts;
};
