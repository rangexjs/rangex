import type { BlockComponent, EditorAPI } from "@rangex/core";

import type { SwapToSourcePlaceholderConfigPortNext } from "#adapters";
import type { ComponentsStore } from "#components-store";
import type { BlockComponentPlacement } from "#engine-links";

export interface HandleSwapToSourcePlaceholderNextParams {
  configPort: SwapToSourcePlaceholderConfigPortNext;
  component: BlockComponent;
  editorAPI: EditorAPI;
  componentsStore: ComponentsStore;
  blockComponentPlacement: BlockComponentPlacement;
}
