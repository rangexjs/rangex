import type { BlockComponent } from "@rangex/core";

import type { Scheduler } from "#utilities";

import type {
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
} from "../BlockQuoteAdapter-types";

export interface BlockQuoteConfigHandleProps {
  readonly component: BlockComponent;
}

export interface BlockQuoteConfigHandle
  extends
    BlockQuoteConfigHandleProps,
    RemoveConfigPort,
    QuickActionsConfigPort<QuickActionsAnchorName> {}

export interface BlockQuotePublicHandle extends RemovePublicPort, QuickActionsPublicPort {}

export interface CreateBlockQuoteHandleParams {
  component: BlockComponent;
  scheduler: Scheduler;
  quickActionsRegistry: ElementRegistry<QuickActionsElementContext, QuickActionsElementOptions>;
}

export interface CreateBlockQuoteHandleResult extends BlockQuoteConfigHandle {}
