import type { BlockComponentLine, EditorAPI } from "@rangex/core";

import type { BlockComponentPlacement } from "#engine-links";

export interface InsertBlockComponentLineParams {
  editorAPI: EditorAPI;
  blockComponentPlacement: BlockComponentPlacement;
  blockComponentLine: BlockComponentLine;
}
