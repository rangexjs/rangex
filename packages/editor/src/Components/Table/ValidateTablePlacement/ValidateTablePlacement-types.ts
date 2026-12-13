import type { TableLimits } from "../TableDefinition";

export interface ValidateTablePlacementParams {
  row: number;
  column: number;
  limits: TableLimits;
}

export interface TablePlacementMismatch {
  field: "row" | "column";
  reason: string;
}

export type ValidateTablePlacementResult = TablePlacementMismatch | null;
