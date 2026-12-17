import type { TableCell } from "@rangex/core";

import type { TableConfigHandle } from "#adapters/Table";

export interface HandleTableContextMenuAppearanceParams {
  configHandle: TableConfigHandle;
}

export interface TableContextMenuAppearance {
  show(tableCell: TableCell): void;
  hide(): void;
  cleanup(): void;
}

export type HandleTableContextMenuAppearanceResult = TableContextMenuAppearance;
