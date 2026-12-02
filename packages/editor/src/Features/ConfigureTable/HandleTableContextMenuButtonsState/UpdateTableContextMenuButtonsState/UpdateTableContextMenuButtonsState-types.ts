import type { EditorAPI, Table } from "@rangex/core";

import type { TableConfigPort } from "#adapters/Table";

export interface CellTypeState {
  header: boolean;
  data: boolean;
}

export interface GetCellTypeButtonsStateParams {
  editorAPI: EditorAPI;
  table: Table;
}

export interface GetCellTypeButtonsStateResult extends CellTypeState {}

export interface VerticalAlignmentState {
  start: boolean;
  center: boolean;
  end: boolean;
}

export interface GetVerticalAlignmentButtonsStateParams {
  editorAPI: EditorAPI;
  table: Table;
}

export interface GetVerticalAlignmentButtonsStateResult extends VerticalAlignmentState {}

export interface IsClearContentsDisabledParams {
  editorAPI: EditorAPI;
  table: Table;
}

export type IsClearContentsDisabledResult = boolean;

export interface UpdateTableContextMenuButtonsStateParams {
  configPort: TableConfigPort;
  editorAPI: EditorAPI;
  table: Table;
}
