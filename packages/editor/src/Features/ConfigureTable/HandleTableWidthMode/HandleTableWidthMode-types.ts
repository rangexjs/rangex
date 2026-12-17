import type { BlockComponent, EditorAPI } from "@rangex/core";

import type { TableConfigHandle } from "#adapters/Table";
import type { EditorStore } from "#editor-store";

export interface HandleTableWidthModeParams {
  configHandle: TableConfigHandle;
  component: BlockComponent;
  editorAPI: EditorAPI;
  editorStore: EditorStore;
}
