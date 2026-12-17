import type { BlockComponent } from "@rangex/core";

import type { Scheduler } from "#utilities";

import type {
  ElementRegistry,
  QuickActionsConfigPort,
  QuickActionsPublicPort,
  RemoveConfigPort,
  RemovePublicPort,
} from "../../_Utilities";

export interface BlockQuoteConfigHandleProps {
  readonly component: BlockComponent;
}

export interface BlockQuoteConfigHandle
  extends BlockQuoteConfigHandleProps, RemoveConfigPort, QuickActionsConfigPort {}

export interface BlockQuotePublicHandle extends RemovePublicPort, QuickActionsPublicPort {}

export interface CreateBlockQuoteHandleParams {
  component: BlockComponent;
  scheduler: Scheduler;
  quickActionsRegistry: ElementRegistry<BlockQuotePublicHandle>;
}

export interface CreateBlockQuoteHandleResult extends BlockQuoteConfigHandle {}
