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
} from "../SeparatorAdapter-types";

export interface SeparatorConfigHandleProps {
  readonly component: BlockComponent;
}

export interface SeparatorConfigHandle
  extends
    SeparatorConfigHandleProps,
    RemoveConfigPort,
    QuickActionsConfigPort<QuickActionsAnchorName> {}

export interface SeparatorPublicHandle extends RemovePublicPort, QuickActionsPublicPort {}

export interface CreateSeparatorHandleParams {
  component: BlockComponent;
  scheduler: Scheduler;
  quickActionsRegistry: ElementRegistry<QuickActionsElementContext, QuickActionsElementOptions>;
}

export interface CreateSeparatorHandleResult extends SeparatorConfigHandle {}
