import type { BlockComponent, TableWidthMode } from "@rangex/core";

import type { BindDerivedStateParams, ReadableState, Scheduler, WritableState } from "#utilities";

import type {
  ElementRegistry,
  QuickActionsConfigPort,
  QuickActionsPublicPort,
  RemoveConfigPort,
  RemovePublicPort,
} from "../../_Utilities";
import type {
  AxisElementContext,
  CellSelectElementContext,
  CellSelectElementOptions,
  ContextMenuElementContext,
  ContextMenuElementOptions,
  EdgeHandleElementOptions,
  GripElementOptions,
  QuickActionsAnchorName,
  QuickActionsElementContext,
  QuickActionsElementOptions,
  TableLimitReachedState,
} from "../TableAdapter-types";
import type { TableActionsConfigPort, TableActionsPublicPort } from "./CreateTableActionsPort";
import type {
  TableCellSelectionConfigPort,
  TableCellSelectionPublicPort,
} from "./CreateTableCellSelectionPort";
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
  bindLimitReached(params: BindDerivedStateParams<TableLimitReachedState>): () => void;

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
    TableGripsConfigPort,
    TableCellSelectionConfigPort {}

export interface TablePublicHandleProps {
  readonly widthMode: WritableState<TableWidthMode>;
  readonly limitReached: ReadableState<TableLimitReachedState>;
}

export interface TablePublicHandle
  extends
    TablePublicHandleProps,
    RemovePublicPort,
    QuickActionsPublicPort,
    TableActionsPublicPort,
    TableContextMenuPublicPort,
    TableGripsPublicPort,
    TableCellSelectionPublicPort {}

export interface CreateTableHandleParams {
  component: BlockComponent;
  scheduler: Scheduler;
  quickActionsRegistry: ElementRegistry<QuickActionsElementContext, QuickActionsElementOptions>;
  contextMenuRegistry: ElementRegistry<ContextMenuElementContext, ContextMenuElementOptions>;
  edgeHandleRegistry: ElementRegistry<AxisElementContext, EdgeHandleElementOptions>;
  gripRegistry: ElementRegistry<AxisElementContext, GripElementOptions>;
  cellSelectRegistry: ElementRegistry<CellSelectElementContext, CellSelectElementOptions>;
}

export interface CreateTableHandleResult extends TableConfigHandle {}
