import type { BlockComponent } from "@rangex/core";

import type { AccordionItemAttrsShape } from "#components/AccordionItem";
import type { Scheduler } from "#utilities";

import type {
  DOMAttrsConfigPortNext,
  DOMAttrsPublicPortNext,
  FloatingElementRegistry,
  QuickActionsConfigPortNext,
  QuickActionsPublicPortNext,
  RemoveConfigPort,
  RemovePublicPort,
} from "../../_Utilities";

export interface AccordionItemConfigHandleProps {
  readonly component: BlockComponent;
}

export interface AccordionItemConfigHandle
  extends
    AccordionItemConfigHandleProps,
    RemoveConfigPort,
    DOMAttrsConfigPortNext<AccordionItemAttrsShape>,
    QuickActionsConfigPortNext {}

export interface AccordionItemPublicHandle
  extends
    RemovePublicPort,
    DOMAttrsPublicPortNext<AccordionItemAttrsShape>,
    QuickActionsPublicPortNext {}

export interface CreateAccordionItemHandleParams {
  component: BlockComponent;
  scheduler: Scheduler;
  quickActionsRegistry: FloatingElementRegistry<AccordionItemPublicHandle>;
}

export interface CreateAccordionItemHandleResult extends AccordionItemConfigHandle {}
