import type { BlockComponent } from "@rangex/core";

import type { TableLimits } from "#components/Table";
import type { GetTablePartsResult } from "#components/Table";
import type { AnchorNames, AnchorPositionStyle } from "#engine-links";
import type { BindDerivedStateParams, ReadableState } from "#utilities";

import type {
  CreateAdapterParams,
  HandleElementContext,
  MountElementFn,
  QuickActionsRegistryAnchorStyleFn,
  QuickActionsRegistryOptions,
  UnwrapConfigPort,
  UnwrapPublicPort,
} from "../_Utilities";
import type { TableConfigHandle, TablePublicHandle } from "./CreateTableHandle";

export interface TableActionButtonState {
  disabled: boolean;
  checked?: boolean;
  info?: string;
}

export interface TableSectionTypeState {
  header: TableActionButtonState;
  body: TableActionButtonState;
  footer: TableActionButtonState;
}

export interface TableMergeSplitState {
  mergeSelected: TableActionButtonState;
  mergeUp: TableActionButtonState;
  mergeDown: TableActionButtonState;
  mergeLeft: TableActionButtonState;
  mergeRight: TableActionButtonState;
  splitHorizontally: TableActionButtonState;
  splitVertically: TableActionButtonState;
  splitFully: TableActionButtonState;
}

export interface TableInsertDeleteState {
  insertRowAbove: TableActionButtonState;
  insertRowBelow: TableActionButtonState;
  insertColumnLeft: TableActionButtonState;
  insertColumnRight: TableActionButtonState;
  deleteRow: TableActionButtonState;
  deleteColumn: TableActionButtonState;
}

export interface TableCellTypeState {
  header: TableActionButtonState;
  data: TableActionButtonState;
}

export interface TableVerticalAlignmentState {
  start: TableActionButtonState;
  center: TableActionButtonState;
  end: TableActionButtonState;
}

export interface TableCellResizingState {
  equalizeColumns: TableActionButtonState;
  minimizeRows: TableActionButtonState;
}

export interface TableClearContentsState extends TableActionButtonState {}

export interface TableActionsState {
  sectionType: TableSectionTypeState;
  mergeSplit: TableMergeSplitState;
  insertDelete: TableInsertDeleteState;
  cellType: TableCellTypeState;
  verticalAlignment: TableVerticalAlignmentState;
  cellResizing: TableCellResizingState;
  clearContents: TableClearContentsState;
}

export type TableSectionTypeAction = "header" | "body" | "footer";
export type TableMergeSplitAction =
  | "mergeSelected"
  | "mergeUp"
  | "mergeDown"
  | "mergeLeft"
  | "mergeRight"
  | "splitHorizontally"
  | "splitVertically"
  | "splitFully";
export type TableInsertDeleteAction =
  | "insertRowAbove"
  | "insertRowBelow"
  | "insertColumnLeft"
  | "insertColumnRight"
  | "deleteRow"
  | "deleteColumn";
export type TableCellTypeAction = "header" | "data";
export type TableVerticalAlignmentAction = "start" | "center" | "end";
export type TableCellResizingAction = "equalizeColumns" | "minimizeRows";

export type TableAxis = "row" | "col";

export type TableAxisElements = Record<TableAxis, HTMLDivElement>;

export type QuickActionsElementContext = HandleElementContext<TablePublicHandle>;

export type ContextMenuElementContext = HandleElementContext<TablePublicHandle>;

export interface AxisElementContext extends HandleElementContext<TablePublicHandle> {
  axis: TableAxis;
}

export interface InsertParams {
  row: number;
  column: number;
}

export type OnInsertCallbackFn = (params: InsertParams) => void;

export interface GripDragStartParams {
  axis: TableAxis;
  dragEvent: DragEvent;
}

export type OnGripDragStartCallbackFn = (params: GripDragStartParams) => void;

export interface GripSelectParams {
  axis: TableAxis;
}

export type OnGripSelectCallbackFn = (params: GripSelectParams) => void;

export type OnSetLockedGripCallbackFn = (lockedGrip: TableAxis | null) => void;

export interface GripMoveParams {
  axis: TableAxis;
}

export type OnGripMoveCallbackFn = (params: GripMoveParams) => void;

export type OnChangeSectionTypeCallbackFn = (action: TableSectionTypeAction) => void;
export type OnChangeMergeSplitCallbackFn = (action: TableMergeSplitAction) => void;
export type OnChangeInsertDeleteCallbackFn = (action: TableInsertDeleteAction) => void;
export type OnChangeCellTypeCallbackFn = (action: TableCellTypeAction) => void;
export type OnChangeVerticalAlignmentCallbackFn = (action: TableVerticalAlignmentAction) => void;
export type OnChangeCellResizingCallbackFn = (action: TableCellResizingAction) => void;
export type OnClearContentsCallbackFn = () => void;
export type OnContextMenuMoveCallbackFn = () => void;

export type QuickActionsAnchorName = keyof GetTablePartsResult;

export type QuickActionsAnchorStyleFn = QuickActionsRegistryAnchorStyleFn<QuickActionsAnchorName>;

export type MountQuickActionsElementFn = MountElementFn<QuickActionsElementContext>;

export type QuickActionsElementOptions = QuickActionsRegistryOptions<QuickActionsAnchorName>;
export type MountContextMenuElementFn = MountElementFn<ContextMenuElementContext>;

export type ContextMenuAnchorName = "block" | "table" | "tableCell";

export type ContextMenuAnchorStyleFn = (
  anchorNames: AnchorNames<ContextMenuAnchorName>,
) => Omit<AnchorPositionStyle, "position">;

export interface ContextMenuElementOptions {
  getAnchorStyle?: ContextMenuAnchorStyleFn;
}

export type MountEdgeHandleElementFn = MountElementFn<AxisElementContext>;

export type EdgeHandleAnchorName = "block" | "table";

export type EdgeHandleAnchorStyleFn = (
  anchorNames: AnchorNames<EdgeHandleAnchorName>,
) => Omit<AnchorPositionStyle, "position">;

export interface EdgeHandleElementOptions {
  getRowAnchorStyle?: EdgeHandleAnchorStyleFn;
  getColAnchorStyle?: EdgeHandleAnchorStyleFn;
  hideDelayMs?: number;
}

export type MountGripElementFn = MountElementFn<AxisElementContext>;

export type GripAnchorName = "block" | "table" | "firstCell" | "lastCell";

export type GripAnchorStyleFn = (
  anchorNames: AnchorNames<GripAnchorName>,
) => Omit<AnchorPositionStyle, "position">;

export interface GripElementOptions {
  getRowAnchorStyle?: GripAnchorStyleFn;
  getColAnchorStyle?: GripAnchorStyleFn;
  hideDelayMs?: number;
}

export interface TableConfigPortProps {
  readonly limits: TableLimits;

  bindCanInsert(params: BindDerivedStateParams<boolean>): () => void;
  bindSelectionActive(params: BindDerivedStateParams<boolean>): () => void;

  onInsert(callback: OnInsertCallbackFn): () => void;

  createHandle(component: BlockComponent): TableConfigHandle;
}

export interface TableConfigPort extends TableConfigPortProps, UnwrapConfigPort {}

export interface TablePublicPortProps {
  readonly limits: TableLimits;
  readonly canInsert: ReadableState<boolean>;
  readonly selectionActive: ReadableState<boolean>;

  insert(params: InsertParams): void;

  registerQuickActionsElement(
    mount: MountQuickActionsElementFn,
    options?: QuickActionsElementOptions,
  ): void;
  registerContextMenuElement(
    mount: MountContextMenuElementFn,
    options?: ContextMenuElementOptions,
  ): void;
  registerEdgeHandleElement(
    mount: MountEdgeHandleElementFn,
    options?: EdgeHandleElementOptions,
  ): void;
  registerGripElement(mount: MountGripElementFn, options?: GripElementOptions): void;
}

export interface TablePublicPort extends TablePublicPortProps, UnwrapPublicPort {}

export interface TableAdapter {
  configPort: TableConfigPort;
  publicPort: TablePublicPort;
}

export interface TableSettings {}

export interface CreateTableAdapterParams extends CreateAdapterParams<TableSettings> {}

export interface CreateTableAdapterResult extends TableAdapter {}
