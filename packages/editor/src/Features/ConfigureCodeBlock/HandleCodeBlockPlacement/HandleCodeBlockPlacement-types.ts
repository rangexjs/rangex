import type { EditorAPI } from "@rangex/core";

import type { CodeBlockConfigPort, CodeBlockPlacementOption } from "#adapters/CodeBlock";
import type { BlockComponentPlacement } from "#engine-links";

export interface HandleCodeBlockPlacementParams {
  configPort: CodeBlockConfigPort;
  editorAPI: EditorAPI;
  blockComponentPlacement: BlockComponentPlacement;
}

export interface IsValidPlacementParams extends CodeBlockPlacementOption {}

export type IsValidPlacementResult = boolean;
