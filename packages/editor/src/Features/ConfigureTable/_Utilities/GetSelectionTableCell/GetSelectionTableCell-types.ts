import type { EditorAPI, TableCell } from "@rangex/core";

export interface GetSelectionTableCellParams {
  editorAPI: EditorAPI;
}

export type GetSelectionTableCellResult = TableCell | null;
