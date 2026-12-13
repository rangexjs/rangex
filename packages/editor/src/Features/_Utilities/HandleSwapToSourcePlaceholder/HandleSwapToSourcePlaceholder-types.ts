import type { BlockComponent, EditorAPI } from "@rangex/core";

import type { CurrentComponentConfigPort, SwapToSourcePlaceholderConfigPort } from "#adapters";
import type { BlockComponentPlacement } from "#engine-links";

export interface HandleSwapToSourcePlaceholderParams {
  port: SwapToSourcePlaceholderConfigPort & CurrentComponentConfigPort<BlockComponent>;
  editorAPI: EditorAPI;
  blockComponentPlacement: BlockComponentPlacement;
}
