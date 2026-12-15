import type { BlockComponent, EditorAPI } from "@rangex/core";

import type { BlockAlignConfigPortNext } from "#adapters";

export interface HandleBlockAlignStateNextParams {
  configPort: BlockAlignConfigPortNext;
  component: BlockComponent;
  editorAPI: EditorAPI;
}
