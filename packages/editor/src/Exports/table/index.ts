export type { TableWidthMode } from "@rangex/core";
export type {
  GripDragStartParams,
  InsertParams,
  OnCanInsertUpdateCallbackFn,
  OnCellResizingUpdateCallbackFn,
  OnCellTypeUpdateCallbackFn,
  OnClearContentsUpdateCallbackFn,
  OnContextMenuToggleCallbackFn,
  OnGripsToggleCallbackFn,
  OnInsertDeleteUpdateCallbackFn,
  OnMergeSplitUpdateCallbackFn,
  OnSectionTypeUpdateCallbackFn,
  OnVerticalAlignmentUpdateCallbackFn,
  OnWidthModeUpdateCallbackFn,
  TableCellResizingAction,
  TableCellResizingState,
  TableCellTypeAction,
  TableCellTypeState,
  TableClearContentsState,
  TableGripAxis,
  TableInsertDeleteAction,
  TableInsertDeleteState,
  TableMergeSplitAction,
  TableMergeSplitState,
  TablePublicPort,
  TableSectionTypeAction,
  TableSectionTypeState,
  TableSettings,
  TableVerticalAlignmentAction,
  TableVerticalAlignmentState,
} from "#adapters/Table";
export type { TableLimits } from "#components/Table";
export { Table } from "#rangex-editor";
export type { CreateTableSchemaParams, TableSchema } from "#components/Table";
export { createTableSchema } from "#components/Table";
