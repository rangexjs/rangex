import type { Table } from "@rangex/core";

export interface CreateColsDragImageParams {
  table: Table;
  startColIndex: number;
  endColIndex: number;
}

export type CreateColsDragImageResult = HTMLDivElement;
