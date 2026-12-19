import type { BlockComponent, TableWidthMode } from "@rangex/core";

import type { BindDerivedStateParams, Scheduler, WritableState } from "#utilities";

import type {
  ElementRegistry,
  QuickActionsConfigPort,
  QuickActionsPublicPort,
  RemoveConfigPort,
  RemovePublicPort,
} from "../../_Utilities";
import type {
  AxisElementContext,
  ContextMenuElementContext,
  ContextMenuElementOptions,
  EdgeHandleElementOptions,
  GripElementOptions,
  QuickActionsAnchorName,
  QuickActionsElementContext,
  QuickActionsElementOptions,
} from "../TableAdapter-types";
import type { TableActionsConfigPort, TableActionsPublicPort } from "./CreateTableActionsPort";
import type {
  TableContextMenuConfigPort,
  TableContextMenuPublicPort,
} from "./CreateTableContextMenuPort";
import type { TableEdgeHandlesConfigPort } from "./CreateTableEdgeHandlesPort";
import type { TableGripsConfigPort, TableGripsPublicPort } from "./CreateTableGripsPort";

export type OnSetWidthModeCallbackFn = (widthMode: TableWidthMode) => void;

export interface TableConfigHandleProps {
  readonly component: BlockComponent;

  bindWidthMode(params: BindDerivedStateParams<TableWidthMode>): () => void;

  onSetWidthMode(callback: OnSetWidthModeCallbackFn): () => void;
}

export interface TableConfigHandle
  extends
    TableConfigHandleProps,
    RemoveConfigPort,
    QuickActionsConfigPort<QuickActionsAnchorName>,
    TableActionsConfigPort,
    TableContextMenuConfigPort,
    TableEdgeHandlesConfigPort,
    TableGripsConfigPort {}

export interface TablePublicHandleProps {
  readonly widthMode: WritableState<TableWidthMode>;
}

export interface TablePublicHandle
  extends
    TablePublicHandleProps,
    RemovePublicPort,
    QuickActionsPublicPort,
    TableActionsPublicPort,
    TableContextMenuPublicPort,
    TableGripsPublicPort {}

export interface CreateTableHandleParams {
  component: BlockComponent;
  scheduler: Scheduler;
  quickActionsRegistry: ElementRegistry<QuickActionsElementContext, QuickActionsElementOptions>;
  contextMenuRegistry: ElementRegistry<ContextMenuElementContext, ContextMenuElementOptions>;
  edgeHandleRegistry: ElementRegistry<AxisElementContext, EdgeHandleElementOptions>;
  gripRegistry: ElementRegistry<AxisElementContext, GripElementOptions>;
}

export interface CreateTableHandleResult extends TableConfigHandle {}
