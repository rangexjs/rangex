import type { EditorAPI } from "@rangex/core";

import type { CodeBlockConfigPort, CodeBlockPlacementOption } from "#adapters/CodeBlock";
import type { BlockComponentPlacement } from "#engine-links";

export interface CanPlaceCodeBlockParams extends CodeBlockPlacementOption {
  selectionAllowed: boolean;
}

export type CanPlaceCodeBlockResult = boolean;

export interface HandleCodeBlockPlacementParams {
  configPort: CodeBlockConfigPort;
  editorAPI: EditorAPI;
  blockComponentPlacement: BlockComponentPlacement;
}
