import { getCommonTableFromSelection } from "../GetCommonTable";
import type { IsTableActiveParams } from "./IsTableActive-types";

/*
 * Returns whether the table holds the selection: its own multi-cell selection, or both selection boundary points.
 */
export const isTableActive = ({ editorAPI, table }: IsTableActiveParams) => {
  if (table.$$isTableSelectionActive) {
    return true;
  }

  const commonTable = getCommonTableFromSelection({ editorAPI });
  const isActive = commonTable === table;

  return isActive;
};
