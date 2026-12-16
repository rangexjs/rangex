import type { BlockComponent } from "@rangex/core";

import type { AccordionItemAttrsShape } from "#components/AccordionItem";
import type { Scheduler } from "#utilities";

import type {
  DOMAttrsConfigPort,
  DOMAttrsPublicPort,
  ElementRegistry,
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
    DOMAttrsConfigPort<AccordionItemAttrsShape>,
    QuickActionsConfigPortNext {}

export interface AccordionItemPublicHandle
  extends
    RemovePublicPort,
    DOMAttrsPublicPort<AccordionItemAttrsShape>,
    QuickActionsPublicPortNext {}

export interface CreateAccordionItemHandleParams {
  component: BlockComponent;
  scheduler: Scheduler;
  quickActionsRegistry: ElementRegistry<AccordionItemPublicHandle>;
}

export interface CreateAccordionItemHandleResult extends AccordionItemConfigHandle {}
