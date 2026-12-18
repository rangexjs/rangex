import type { BlockComponent, EditorAPI, Table } from "@rangex/core";

import type { TableConfigHandle } from "#adapters/Table";
import type { TableLimits } from "#components/Table";

export type GetActiveTableFn = () => Table | null;

export interface TableActionHandlerParams {
  configHandle: TableConfigHandle;
  editorAPI: EditorAPI;
  getActiveTable: GetActiveTableFn;
  limits: TableLimits;
}

export interface HandleSelectionTypeParams extends TableActionHandlerParams {}

export interface HandleMergeSplitParams extends TableActionHandlerParams {}

export interface HandleInsertDeleteParams extends TableActionHandlerParams {}

export interface HandleCellTypeParams extends TableActionHandlerParams {}

export interface HandleVerticalAlignmentParams extends TableActionHandlerParams {}

export interface HandleCellResizingParams extends TableActionHandlerParams {}

export interface HandleClearContentsParams extends TableActionHandlerParams {}

export interface HandleTableContextMenuButtonsInteractionParams {
  configHandle: TableConfigHandle;
  component: BlockComponent;
  editorAPI: EditorAPI;
  limits: TableLimits;
}
