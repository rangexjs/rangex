import type { BlockComponent, EditorAPI } from "@rangex/core";

import type { BlockAlignConfigPort } from "#adapters";

export interface HandleBlockAlignStateParams {
  configPort: BlockAlignConfigPort;
  component: BlockComponent;
  editorAPI: EditorAPI;
}
