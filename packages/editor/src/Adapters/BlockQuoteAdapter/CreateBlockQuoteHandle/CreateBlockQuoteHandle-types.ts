import type { BlockComponent } from "@rangex/core";

import type { Scheduler } from "#utilities";

import type {
  ElementRegistry,
  QuickActionsConfigPortNext,
  QuickActionsPublicPortNext,
  RemoveConfigPort,
  RemovePublicPort,
} from "../../_Utilities";

export interface BlockQuoteConfigHandleProps {
  readonly component: BlockComponent;
}

export interface BlockQuoteConfigHandle
  extends BlockQuoteConfigHandleProps, RemoveConfigPort, QuickActionsConfigPortNext {}

export interface BlockQuotePublicHandle extends RemovePublicPort, QuickActionsPublicPortNext {}

export interface CreateBlockQuoteHandleParams {
  component: BlockComponent;
  scheduler: Scheduler;
  quickActionsRegistry: ElementRegistry<BlockQuotePublicHandle>;
}

export interface CreateBlockQuoteHandleResult extends BlockQuoteConfigHandle {}
