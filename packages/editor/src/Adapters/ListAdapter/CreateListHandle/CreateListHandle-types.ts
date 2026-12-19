import type { BlockComponent, ListLocalName } from "@rangex/core";

import type { BindDerivedStateParams, Scheduler, WritableState } from "#utilities";

import type {
  ElementRegistry,
  QuickActionsConfigPort,
  QuickActionsPublicPort,
  RemoveConfigPort,
  RemovePublicPort,
} from "../../_Utilities";
import type { OnSetLocalNameCallbackFn } from "../ListAdapter-types";
import type {
  QuickActionsAnchorName,
  QuickActionsElementContext,
  QuickActionsElementOptions,
} from "../ListAdapter-types";

export interface ListConfigHandleProps {
  readonly component: BlockComponent;

  bindLocalName(params: BindDerivedStateParams<ListLocalName>): () => void;

  onSetLocalName(callback: OnSetLocalNameCallbackFn): () => void;
}

export interface ListConfigHandle
  extends ListConfigHandleProps, RemoveConfigPort, QuickActionsConfigPort<QuickActionsAnchorName> {}

export interface ListPublicHandleProps {
  readonly localName: WritableState<ListLocalName>;
}

export interface ListPublicHandle
  extends ListPublicHandleProps, RemovePublicPort, QuickActionsPublicPort {}

export interface CreateListHandleParams {
  component: BlockComponent;
  scheduler: Scheduler;
  quickActionsRegistry: ElementRegistry<QuickActionsElementContext, QuickActionsElementOptions>;
}

export interface CreateListHandleResult extends ListConfigHandle {}
