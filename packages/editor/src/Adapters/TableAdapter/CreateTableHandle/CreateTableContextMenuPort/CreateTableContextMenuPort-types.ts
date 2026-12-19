import type { BindDerivedStateParams, ReadableState, Scheduler } from "#utilities";

import type { ElementRegistry } from "../../../_Utilities";
import type {
  ContextMenuElementOptions,
  OnChangeCellResizingCallbackFn,
  OnChangeCellTypeCallbackFn,
  OnChangeInsertDeleteCallbackFn,
  OnChangeMergeSplitCallbackFn,
  OnChangeSectionTypeCallbackFn,
  OnChangeVerticalAlignmentCallbackFn,
  OnClearContentsCallbackFn,
  OnContextMenuMoveCallbackFn,
  TableCellResizingAction,
  TableCellResizingState,
  TableCellTypeAction,
  TableCellTypeState,
  TableClearContentsState,
  TableContextMenuButtonsState,
  TableInsertDeleteAction,
  TableInsertDeleteState,
  TableMergeSplitAction,
  TableMergeSplitState,
  TableSectionTypeAction,
  TableSectionTypeState,
  TableVerticalAlignmentAction,
  TableVerticalAlignmentState,
} from "../../TableAdapter-types";

export interface TableContextMenuConfigPort {
  getContextMenuOptions(): Required<ContextMenuElementOptions>;

  bindContextMenuButtons(params: BindDerivedStateParams<TableContextMenuButtonsState>): () => void;
  bindContextMenuOpen(params: BindDerivedStateParams<boolean>): () => void;

  onChangeSectionType(callback: OnChangeSectionTypeCallbackFn): () => void;
  onChangeMergeSplit(callback: OnChangeMergeSplitCallbackFn): () => void;
  onChangeInsertDelete(callback: OnChangeInsertDeleteCallbackFn): () => void;
  onChangeCellType(callback: OnChangeCellTypeCallbackFn): () => void;
  onChangeVerticalAlignment(callback: OnChangeVerticalAlignmentCallbackFn): () => void;
  onChangeCellResizing(callback: OnChangeCellResizingCallbackFn): () => void;
  onClear(callback: OnClearContentsCallbackFn): () => void;

  notifyContextMenuMove(): void;

  createContextMenuElement(): HTMLDivElement;
  removeContextMenuElement(): void;
}

export interface TableContextMenuPublicPort {
  readonly contextMenuOpen: ReadableState<boolean>;
  readonly sectionType: ReadableState<TableSectionTypeState>;
  readonly mergeSplit: ReadableState<TableMergeSplitState>;
  readonly insertDelete: ReadableState<TableInsertDeleteState>;
  readonly cellType: ReadableState<TableCellTypeState>;
  readonly verticalAlignment: ReadableState<TableVerticalAlignmentState>;
  readonly cellResizing: ReadableState<TableCellResizingState>;
  readonly clearContents: ReadableState<TableClearContentsState>;

  changeSectionType(action: TableSectionTypeAction): void;
  changeMergeSplit(action: TableMergeSplitAction): void;
  changeInsertDelete(action: TableInsertDeleteAction): void;
  changeCellType(action: TableCellTypeAction): void;
  changeVerticalAlignment(action: TableVerticalAlignmentAction): void;
  changeCellResizing(action: TableCellResizingAction): void;
  clear(): void;

  onContextMenuMove(callback: OnContextMenuMoveCallbackFn): () => void;
}

export interface TableContextMenuPort {
  configPort: TableContextMenuConfigPort;
  publicPort: TableContextMenuPublicPort;
}

export interface TableContextMenuPortInternals {
  contextMenuElement: HTMLDivElement | null;
}

export interface CreateTableContextMenuPortParams<Context> {
  scheduler: Scheduler;
  contextMenuRegistry: ElementRegistry<Context, ContextMenuElementOptions>;
  defaultOptions: Required<ContextMenuElementOptions>;
  getContext: () => Context;
}

export interface CreateTableContextMenuPortResult extends TableContextMenuPort {}
