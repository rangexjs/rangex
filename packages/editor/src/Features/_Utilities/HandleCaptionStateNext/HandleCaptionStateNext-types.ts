import type { BlockComponent, EditorAPI } from "@rangex/core";

import type { CaptionConfigPortNext } from "#adapters";

export interface HandleCaptionStateNextParams {
  configPort: CaptionConfigPortNext;
  component: BlockComponent;
  editorAPI: EditorAPI;
  localName: string;
}
