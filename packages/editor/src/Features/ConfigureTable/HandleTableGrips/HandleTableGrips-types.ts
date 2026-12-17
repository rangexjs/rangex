import type { BlockComponent, EditorAPI, Table, TableCell } from "@rangex/core";

import type { TableConfigHandle } from "#adapters/Table";

export interface GetGripEdgeCellsParams {
  table: Table;
  tableCell: TableCell;
}

export interface GetGripEdgeCellsResult {
  firstCell: TableCell;
  lastCell: TableCell;
}

export interface SetDragImageParams {
  dragEvent: DragEvent;
  table: Table;
  tableCells: TableCell[];
}

export interface ApplyDragImageParams {
  dataTransfer: DataTransfer;
  dragImage: HTMLElement;
  offsetX: number;
  offsetY: number;
}

export interface HandleTableGripsParams {
  configHandle: TableConfigHandle;
  component: BlockComponent;
  editorAPI: EditorAPI;
}
