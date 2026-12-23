import { collectMismatches } from "../../_Utilities";
import type {
  TableParamsMismatches,
  ValidateTableColumnCountParams,
  ValidateTableColumnCountResult,
  ValidateTableParamsParams,
  ValidateTableParamsResult,
  ValidateTablePartialParamsParams,
  ValidateTablePartialParamsResult,
  ValidateTableRowCountParams,
  ValidateTableRowCountResult,
} from "./ValidateTableParams-types";

const isCountWithin = (value: number, max: number) =>
  Number.isInteger(value) && value >= 1 && value <= max;

/*
 * A row count is valid if it's an integer from 1 to its limit. Returns the mismatch, or null when it's valid.
 */
export const validateTableRowCount = ({
  row,
  limits,
}: ValidateTableRowCountParams): ValidateTableRowCountResult => {
  if (!isCountWithin(row, limits.maxRows)) {
    return { reason: `must be an integer from 1 to ${limits.maxRows}` };
  }

  return null;
};

/*
 * A column count is valid if it's an integer from 1 to its limit. Returns the mismatch, or null when it's valid.
 */
export const validateTableColumnCount = ({
  column,
  limits,
}: ValidateTableColumnCountParams): ValidateTableColumnCountResult => {
  if (!isCountWithin(column, limits.maxCols)) {
    return { reason: `must be an integer from 1 to ${limits.maxCols}` };
  }

  return null;
};

/*
 * Validates every param a table is placed with, by the given limits. Returns every failed param's mismatch by the
 * param's name, or null when a table can be placed with them.
 */
export const validateTableParams = ({
  row,
  column,
  limits,
}: ValidateTableParamsParams): ValidateTableParamsResult => {
  const rowMismatch = validateTableRowCount({ row, limits });
  const columnMismatch = validateTableColumnCount({ column, limits });

  const mismatches = collectMismatches<TableParamsMismatches>({
    row: rowMismatch,
    column: columnMismatch,
  });

  return mismatches;
};

/*
 * Validates only the given params, by the given limits: one left out isn't checked. Returns every failed param's
 * mismatch by the param's name, or null when the given ones are valid.
 */
export const validateTablePartialParams = ({
  row,
  column,
  limits,
}: ValidateTablePartialParamsParams): ValidateTablePartialParamsResult => {
  const rowMismatch = row === undefined ? null : validateTableRowCount({ row, limits });
  const columnMismatch = column === undefined ? null : validateTableColumnCount({ column, limits });

  const mismatches = collectMismatches<TableParamsMismatches>({
    row: rowMismatch,
    column: columnMismatch,
  });

  return mismatches;
};
