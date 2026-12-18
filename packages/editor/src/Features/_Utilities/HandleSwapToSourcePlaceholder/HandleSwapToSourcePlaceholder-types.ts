import type { BlockComponent, EditorAPI } from "@rangex/core";

import type { SwapToSourcePlaceholderConfigPort } from "#adapters";
import type { ComponentsStore } from "#components-store";
import type { BlockComponentPlacement } from "#engine-links";

export interface HandleSwapToSourcePlaceholderParams {
  configPort: SwapToSourcePlaceholderConfigPort;
  component: BlockComponent;
  editorAPI: EditorAPI;
  componentsStore: ComponentsStore;
  blockComponentPlacement: BlockComponentPlacement;
}
