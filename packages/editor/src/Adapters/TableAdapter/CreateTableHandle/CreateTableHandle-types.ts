import type { BlockComponent, TableWidthMode } from "@rangex/core";

import type { BindDerivedStateParams, Scheduler, WritableState } from "#utilities";

import type {
  ElementRegistry,
  QuickActionsConfigPort,
  QuickActionsPublicPort,
  RemoveConfigPort,
  RemovePublicPort,
} from "../../_Utilities";
import type { TableAxisElementContext } from "../TableAdapter-types";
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
    QuickActionsConfigPort,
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
    TableContextMenuPublicPort,
    TableGripsPublicPort {}

export interface CreateTableHandleParams {
  component: BlockComponent;
  scheduler: Scheduler;
  quickActionsRegistry: ElementRegistry<TablePublicHandle>;
  contextMenuRegistry: ElementRegistry<TablePublicHandle>;
  edgeHandleRegistry: ElementRegistry<TableAxisElementContext>;
  gripRegistry: ElementRegistry<TableAxisElementContext>;
}

export interface CreateTableHandleResult extends TableConfigHandle {}
