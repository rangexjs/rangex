import type { BlockComponent } from "@rangex/core";

import type { TableLimits, TableParamsMismatches } from "#components/Table";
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

export interface TableActionButtonState<Reason extends string> {
  disabled: boolean;
  checked?: boolean;
  reason?: Reason;
}

export type TableMergeSelectedReason = "notMultipleCells" | "differentSections";
export type TableMergeVerticalReason =
  | "notSingleCell"
  | "noNeighbor"
  | "spanMismatch"
  | "differentSections";
export type TableMergeHorizontalReason = "notSingleCell" | "noNeighbor" | "spanMismatch";
export type TableSplitHorizontallyReason = "notSingleCell" | "maxCols";
export type TableSplitVerticallyReason = "notSingleCell" | "maxRows";
export type TableSplitFullyReason = "notSpanned";
export type TableInsertRowReason = "insertNotAllowed" | "maxRows";
export type TableInsertColumnReason = "insertNotAllowed" | "maxCols";
export type TableDeleteReason = "deleteNotAllowed";
export type TableSectionTypeReason = "alreadyInSection";
export type TableTouchCellSelectionReason = "singleCell";
export type TableHeaderColumnReason = "noBodyRows" | "notFirstColumn";

export interface TableSectionTypeState {
  header: TableActionButtonState<TableSectionTypeReason>;
  body: TableActionButtonState<TableSectionTypeReason>;
  footer: TableActionButtonState<TableSectionTypeReason>;
}

export interface TableMergeSplitState {
  mergeSelected: TableActionButtonState<TableMergeSelectedReason>;
  mergeUp: TableActionButtonState<TableMergeVerticalReason>;
  mergeDown: TableActionButtonState<TableMergeVerticalReason>;
  mergeLeft: TableActionButtonState<TableMergeHorizontalReason>;
  mergeRight: TableActionButtonState<TableMergeHorizontalReason>;
  splitHorizontally: TableActionButtonState<TableSplitHorizontallyReason>;
  splitVertically: TableActionButtonState<TableSplitVerticallyReason>;
  splitFully: TableActionButtonState<TableSplitFullyReason>;
}

export interface TableInsertDeleteState {
  insertRowAbove: TableActionButtonState<TableInsertRowReason>;
  insertRowBelow: TableActionButtonState<TableInsertRowReason>;
  insertColumnLeft: TableActionButtonState<TableInsertColumnReason>;
  insertColumnRight: TableActionButtonState<TableInsertColumnReason>;
  deleteRow: TableActionButtonState<TableDeleteReason>;
  deleteColumn: TableActionButtonState<TableDeleteReason>;
}

export interface TableCellTypeState {
  header: TableActionButtonState<never>;
  data: TableActionButtonState<never>;
}

export interface TableVerticalAlignmentState {
  start: TableActionButtonState<never>;
  center: TableActionButtonState<never>;
  end: TableActionButtonState<never>;
}

export interface TableCellResizingState {
  equalizeColumns: TableActionButtonState<never>;
  minimizeRows: TableActionButtonState<never>;
}

export interface TableHeaderColumnState extends TableActionButtonState<TableHeaderColumnReason> {}

export interface TableClearContentsState extends TableActionButtonState<never> {}

export interface TableTouchCellSelectionState extends TableActionButtonState<TableTouchCellSelectionReason> {}

export interface TableActionsState {
  sectionType: TableSectionTypeState;
  mergeSplit: TableMergeSplitState;
  insertDelete: TableInsertDeleteState;
  cellType: TableCellTypeState;
  headerColumn: TableHeaderColumnState;
  verticalAlignment: TableVerticalAlignmentState;
  cellResizing: TableCellResizingState;
  clearContents: TableClearContentsState;
  touchCellSelection: TableTouchCellSelectionState;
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

export type TableLimitReachedState = Record<TableAxis, boolean>;

export type TableAxisElements = Record<TableAxis, HTMLDivElement>;

export type QuickActionsElementContext = HandleElementContext<TablePublicHandle>;

export type ContextMenuElementContext = HandleElementContext<TablePublicHandle>;

export interface AxisElementContext extends HandleElementContext<TablePublicHandle> {
  axis: TableAxis;
}

export interface CreateTouchCellSelectElementParams {
  isCurrent: boolean;
}

export interface TouchCellSelectElementContext
  extends HandleElementContext<TablePublicHandle>, CreateTouchCellSelectElementParams {}

export interface TablePlacementOption {
  row: number;
  column: number;
}

export interface InsertParams extends TablePlacementOption {}

export interface ValidateParams extends TablePlacementOption {}

export interface ValidatePartialParams {
  row?: number;
  column?: number;
}

export type ValidateResult = TableParamsMismatches | null;

export type OnInsertCallbackFn = (params: InsertParams) => void;
export type ValidateProviderFn = (params: ValidateParams) => ValidateResult;
export type ValidatePartialProviderFn = (params: ValidatePartialParams) => ValidateResult;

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
export type OnChangeHeaderColumnCallbackFn = (isHeader: boolean) => void;
export type OnChangeVerticalAlignmentCallbackFn = (action: TableVerticalAlignmentAction) => void;
export type OnChangeCellResizingCallbackFn = (action: TableCellResizingAction) => void;
export type OnClearContentsCallbackFn = () => void;
export type OnContextMenuMoveCallbackFn = () => void;
export type OnStartTouchCellSelectionCallbackFn = () => void;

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

export type MountTouchCellSelectElementFn = MountElementFn<TouchCellSelectElementContext>;

export type TouchCellSelectAnchorName = "block" | "table" | "tableCell";

export type TouchCellSelectAnchorStyleFn = (
  anchorNames: AnchorNames<TouchCellSelectAnchorName>,
) => Omit<AnchorPositionStyle, "position">;

export interface TouchCellSelectElementOptions {
  getAnchorStyle?: TouchCellSelectAnchorStyleFn;
}

export interface TableConfigPortProps {
  readonly limits: TableLimits;
  readonly headerColumnMode: TableHeaderColumnMode;

  bindCanInsert(params: BindDerivedStateParams<boolean>): () => void;
  bindSelectionActive(params: BindDerivedStateParams<boolean>): () => void;

  onInsert(callback: OnInsertCallbackFn): () => void;

  registerValidate(provider: ValidateProviderFn): void;
  registerValidatePartial(provider: ValidatePartialProviderFn): void;

  createHandle(component: BlockComponent): TableConfigHandle;
}

export interface TableConfigPort extends TableConfigPortProps, UnwrapConfigPort {}

export interface TablePublicPortProps {
  readonly limits: TableLimits;
  readonly canInsert: ReadableState<boolean>;
  readonly selectionActive: ReadableState<boolean>;

  insert(params: InsertParams): void;

  validate(params: ValidateParams): ValidateResult;
  validatePartial(params: ValidatePartialParams): ValidateResult;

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
  registerTouchCellSelectElement(
    mount: MountTouchCellSelectElementFn,
    options?: TouchCellSelectElementOptions,
  ): void;
}

export interface TablePublicPort extends TablePublicPortProps, UnwrapPublicPort {}

export interface TableAdapter {
  configPort: TableConfigPort;
  publicPort: TablePublicPort;
}

export type TableHeaderColumnMode = "first" | "selected";

export interface TableSettings {
  headerColumnMode?: TableHeaderColumnMode;
}

export interface CreateTableAdapterParams extends CreateAdapterParams<TableSettings> {}

export interface CreateTableAdapterResult extends TableAdapter {}
