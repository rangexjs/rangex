import type { BlockComponent, EditorAPI } from "@rangex/core";

import type { CaptionConfigPort, CurrentComponentConfigPort } from "#adapters";

export interface HandleCaptionStateParams {
  port: CaptionConfigPort & CurrentComponentConfigPort<BlockComponent>;
  editorAPI: EditorAPI;
  localName: string;
}
