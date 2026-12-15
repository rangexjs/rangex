import type { AccordionItemPublicPort } from "@rangex/editor/accordion-item";

import { createStateAccessor, type PreserveUndefined } from "../../_Utilities";
import type { ReactiveAccordionItemPort } from "./AccordionItem-types";

export const AccordionItem = <T extends AccordionItemPublicPort | undefined>(
  publicPort: T,
): PreserveUndefined<T, ReactiveAccordionItemPort> => {
  if (!publicPort) {
    return undefined as PreserveUndefined<T, ReactiveAccordionItemPort>;
  }

  const port: ReactiveAccordionItemPort = {
    canInsert: createStateAccessor(publicPort.canInsert),
    canWrap: createStateAccessor(publicPort.canWrap),
    isSelectionActive: createStateAccessor(publicPort.isSelectionActive),
  };

  return port as PreserveUndefined<T, ReactiveAccordionItemPort>;
};
