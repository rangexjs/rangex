import type { AccordionItemAttrs } from "@rangex/editor/accordion-item";
import type { Accessor } from "solid-js";

export interface ReactiveAccordionItemHandle {
  domAttrs: Accessor<AccordionItemAttrs | null>;
  quickActionsOpen: Accessor<boolean>;
}
