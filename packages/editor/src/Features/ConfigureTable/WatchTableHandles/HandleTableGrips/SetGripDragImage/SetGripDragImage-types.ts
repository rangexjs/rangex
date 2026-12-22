import type { Table, TableCell } from "@rangex/core";

import type { TableAxis } from "#adapters/Table";

export interface ApplyDragImageParams {
  dataTransfer: DataTransfer;
  dragImage: HTMLElement;
  offsetX: number;
  offsetY: number;
}

export interface SetAxisDragImageParams {
  dragEvent: DragEvent;
  table: Table;
  tableCells: TableCell[];
}

export interface SetGripDragImageParams extends SetAxisDragImageParams {
  axis: TableAxis;
}
