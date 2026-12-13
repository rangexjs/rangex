import type { CreateTableCellNestedEditableProps, CreateTableParams } from "@rangex/core";

import type { BlockComponentDefinition } from "../../_Utilities";

export interface TableCellNestedEditableDefinition extends Pick<
  CreateTableCellNestedEditableProps,
  | "allowedComponents"
  | "allowedContentLineLocalNames"
  | "allowedContentLineStyleAttrNames"
  | "allowedGlyphFormatterStyleAttrNames"
  | "allowedGlyphFormatterInlineTags"
> {}

export interface TableNodeDefinition extends Pick<
  CreateTableParams,
  "minColWidth" | "minRowHeight" | "defaultRowHeight" | "defaultColWidth" | "tableCellsEditable"
> {
  cellNestedEditableProps: TableCellNestedEditableDefinition;
}

export interface TableDefinition {
  blockComponent: BlockComponentDefinition;
  table: TableNodeDefinition;
}

/*
 * How large a table can grow: the editor doesn't create, or grow a table into, one larger than these
 */
export interface TableLimits {
  maxRows: number;
  maxCols: number;
}

export interface TableLimitsParams {
  maxRows?: number;
  maxCols?: number;
}

export type ResolveTableLimitsResult = TableLimits;
