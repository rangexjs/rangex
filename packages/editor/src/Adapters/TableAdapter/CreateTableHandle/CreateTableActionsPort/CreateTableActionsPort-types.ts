import type { BindDerivedStateParams, ReadableState, Scheduler } from "#utilities";

import type {
  OnChangeCellResizingCallbackFn,
  OnChangeCellTypeCallbackFn,
  OnChangeHeaderColumnCallbackFn,
  OnChangeInsertDeleteCallbackFn,
  OnChangeMergeSplitCallbackFn,
  OnChangeSectionTypeCallbackFn,
  OnChangeVerticalAlignmentCallbackFn,
  OnClearContentsCallbackFn,
  TableActionsState,
  TableCellResizingAction,
  TableCellResizingState,
  TableCellTypeAction,
  TableCellTypeState,
  TableClearContentsState,
  TableHeaderColumnState,
  TableInsertDeleteAction,
  TableInsertDeleteState,
  TableMergeSplitAction,
  TableMergeSplitState,
  TableSectionTypeAction,
  TableSectionTypeState,
  TableTouchCellSelectionState,
  TableVerticalAlignmentAction,
  TableVerticalAlignmentState,
} from "../../TableAdapter-types";

export interface TableActionsConfigPort {
  bindActions(params: BindDerivedStateParams<TableActionsState>): () => void;

  onChangeSectionType(callback: OnChangeSectionTypeCallbackFn): () => void;
  onChangeMergeSplit(callback: OnChangeMergeSplitCallbackFn): () => void;
  onChangeInsertDelete(callback: OnChangeInsertDeleteCallbackFn): () => void;
  onChangeCellType(callback: OnChangeCellTypeCallbackFn): () => void;
  onChangeHeaderColumn(callback: OnChangeHeaderColumnCallbackFn): () => void;
  onChangeVerticalAlignment(callback: OnChangeVerticalAlignmentCallbackFn): () => void;
  onChangeCellResizing(callback: OnChangeCellResizingCallbackFn): () => void;
  onClear(callback: OnClearContentsCallbackFn): () => void;
}

export interface TableActionsPublicPort {
  readonly sectionType: ReadableState<TableSectionTypeState>;
  readonly mergeSplit: ReadableState<TableMergeSplitState>;
  readonly insertDelete: ReadableState<TableInsertDeleteState>;
  readonly cellType: ReadableState<TableCellTypeState>;
  readonly headerColumn: ReadableState<TableHeaderColumnState>;
  readonly verticalAlignment: ReadableState<TableVerticalAlignmentState>;
  readonly cellResizing: ReadableState<TableCellResizingState>;
  readonly clearContents: ReadableState<TableClearContentsState>;
  readonly touchCellSelection: ReadableState<TableTouchCellSelectionState>;

  changeSectionType(action: TableSectionTypeAction): void;
  changeMergeSplit(action: TableMergeSplitAction): void;
  changeInsertDelete(action: TableInsertDeleteAction): void;
  changeCellType(action: TableCellTypeAction): void;
  changeHeaderColumn(isHeader: boolean): void;
  changeVerticalAlignment(action: TableVerticalAlignmentAction): void;
  changeCellResizing(action: TableCellResizingAction): void;
  clear(): void;
}

export interface TableActionsPort {
  configPort: TableActionsConfigPort;
  publicPort: TableActionsPublicPort;
}

export interface CreateTableActionsPortParams {
  scheduler: Scheduler;
}

export interface CreateTableActionsPortResult extends TableActionsPort {}
