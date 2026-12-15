import type { AccordionItemPublicHandle } from "@rangex/editor/accordion-item";

import { createStateAccessor } from "../../../_Utilities";
import type { ReactiveAccordionItemHandle } from "./AccordionItemHandle-types";

export const AccordionItemHandle = (
  publicHandle: AccordionItemPublicHandle,
): ReactiveAccordionItemHandle => {
  const handle: ReactiveAccordionItemHandle = {
    domAttrs: createStateAccessor(publicHandle.domAttrs),
    isQuickActionsOpen: createStateAccessor(publicHandle.isQuickActionsOpen),
  };

  return handle;
};
