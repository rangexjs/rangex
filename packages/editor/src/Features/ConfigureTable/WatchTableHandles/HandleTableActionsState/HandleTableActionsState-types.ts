import type { BlockComponent, EditorAPI } from "@rangex/core";

import type { TableConfigHandle, TableHeaderColumnMode } from "#adapters/Table";
import type { TableLimits } from "#components/Table";
import type { EditorStore } from "#editor-store";

export interface HandleTableActionsStateParams {
  configHandle: TableConfigHandle;
  component: BlockComponent;
  editorAPI: EditorAPI;
  editorStore: EditorStore;
  limits: TableLimits;
  headerColumnMode: TableHeaderColumnMode;
}
