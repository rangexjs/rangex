import { getLineBlockComponent } from "../../_Utilities";
import { createAccordionItem } from "../CreateAccordionItem";
import { getAccordionItemParts } from "../GetAccordionItemParts";
import type {
  InsertAccordionItemParams,
  InsertAccordionItemResult,
} from "./InsertAccordionItem-types";

/*
 * Inserts an AccordionItem with the given attributes at the selection, in place of an empty ContentLine, and returns
 * its parts. The attributes must be valid (see validateAccordionItemPlacement).
 */
export const insertAccordionItem = ({
  blockComponentPlacement,
  attrs,
}: InsertAccordionItemParams): InsertAccordionItemResult => {
  const accordionItemLine = createAccordionItem({ attrs });
  const blockComponent = getLineBlockComponent({ blockComponentLine: accordionItemLine });

  blockComponentPlacement.insertBySelection({
    lines: [accordionItemLine],
    shouldReplaceContentLineIfEmpty: true,
  });

  const accordionItemParts = getAccordionItemParts({ blockComponent });

  return accordionItemParts;
};
