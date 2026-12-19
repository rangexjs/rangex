import type { BlockComponent } from "@rangex/core";

import type { AccordionItemAttrsShape } from "#components/AccordionItem";
import type { Scheduler } from "#utilities";

import type {
  DOMAttrsConfigPort,
  DOMAttrsPublicPort,
  ElementRegistry,
  QuickActionsConfigPort,
  QuickActionsPublicPort,
  RemoveConfigPort,
  RemovePublicPort,
} from "../../_Utilities";
import type {
  QuickActionsAnchorName,
  QuickActionsElementContext,
  QuickActionsElementOptions,
} from "../AccordionItemAdapter-types";

export interface AccordionItemConfigHandleProps {
  readonly component: BlockComponent;
}

export interface AccordionItemConfigHandle
  extends
    AccordionItemConfigHandleProps,
    RemoveConfigPort,
    DOMAttrsConfigPort<AccordionItemAttrsShape>,
    QuickActionsConfigPort<QuickActionsAnchorName> {}

export interface AccordionItemPublicHandle
  extends RemovePublicPort, DOMAttrsPublicPort<AccordionItemAttrsShape>, QuickActionsPublicPort {}

export interface CreateAccordionItemHandleParams {
  component: BlockComponent;
  scheduler: Scheduler;
  quickActionsRegistry: ElementRegistry<QuickActionsElementContext, QuickActionsElementOptions>;
}

export interface CreateAccordionItemHandleResult extends AccordionItemConfigHandle {}
