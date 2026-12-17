import type { BlockComponent, EditorAPI, Table, TableCell, TableCol } from "@rangex/core";

import type { TableConfigHandle } from "#adapters/Table";
import type { TableLimits } from "#components/Table";

export type TableEdgeAxis = "row" | "col";

export interface TableEdgeDragState {
  axis: TableEdgeAxis;
  table: Table;
  startPointer: number;
  startEdgeOffset: number;
  hasMoved: boolean;
  hasChanged: boolean;
  isExactWidthEnsured: boolean;
}

export interface TableEdgeGroup {
  tableCells: Set<TableCell>;
  start: number;
  isWholeTable: boolean;
}

export interface GetTableColsParams {
  table: Table;
}

export type GetTableColsResult = TableCol[];

export interface GetEdgeParams {
  axis: TableEdgeAxis;
  table: Table;
}

export interface GetEdgeOffsetParams {
  axis: TableEdgeAxis;
  table: Table;
}

export interface GetLastGroupParams {
  axis: TableEdgeAxis;
  table: Table;
}

export interface CanAddParams {
  limits: TableLimits;
  axis: TableEdgeAxis;
  table: Table;
}

export interface EnsureExactWidthParams {
  dragState: TableEdgeDragState;
}

export interface AddLastParams {
  dragState: TableEdgeDragState;
}

export interface DeleteGroupParams {
  axis: TableEdgeAxis;
  table: Table;
  tableCells: TableCell[];
}

export interface RemoveLastGroupParams {
  editorAPI: EditorAPI;
  dragState: TableEdgeDragState;
  group: TableEdgeGroup;
}

export interface ResolveEdgeDragParams {
  limits: TableLimits;
  editorAPI: EditorAPI;
  dragState: TableEdgeDragState;
  pointerOffset: number;
}

export interface HandleTableEdgeHandlesParams {
  configHandle: TableConfigHandle;
  component: BlockComponent;
  editorAPI: EditorAPI;
  limits: TableLimits;
}
