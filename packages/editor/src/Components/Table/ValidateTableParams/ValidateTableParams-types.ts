import type { TableLimits } from "../TableDefinition";

export interface TableParamMismatch {
  reason: string;
}

export interface TableParamsMismatches {
  row?: TableParamMismatch;
  column?: TableParamMismatch;
}

export interface ValidateTableRowCountParams {
  row: number;
  limits: TableLimits;
}

export type ValidateTableRowCountResult = TableParamMismatch | null;

export interface ValidateTableColumnCountParams {
  column: number;
  limits: TableLimits;
}

export type ValidateTableColumnCountResult = TableParamMismatch | null;

export interface ValidateTableParamsParams {
  row: number;
  column: number;
  limits: TableLimits;
}

export type ValidateTableParamsResult = TableParamsMismatches | null;

export interface ValidateTablePartialParamsParams {
  row?: number;
  column?: number;
  limits: TableLimits;
}

export type ValidateTablePartialParamsResult = TableParamsMismatches | null;
