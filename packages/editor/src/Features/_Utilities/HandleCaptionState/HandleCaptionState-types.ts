import type { BlockComponent, EditorAPI } from "@rangex/core";

import type { CaptionConfigPort } from "#adapters";

export interface HandleCaptionStateParams {
  configPort: CaptionConfigPort;
  component: BlockComponent;
  editorAPI: EditorAPI;
  localName: string;
}
