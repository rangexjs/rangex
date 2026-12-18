import type { Table } from "@rangex/core";

export interface CreateRowsDragImageParams {
  table: Table;
  startRowIndex: number;
  endRowIndex: number;
}

export type CreateRowsDragImageResult = HTMLDivElement;
