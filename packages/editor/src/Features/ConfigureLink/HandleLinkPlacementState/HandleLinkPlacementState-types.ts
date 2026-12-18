import type { EditorAPI } from "@rangex/core";

import type { LinkConfigPort } from "#adapters/Link";
import type { EditorStore } from "#editor-store";

export interface HandleLinkPlacementStateParams {
  configPort: LinkConfigPort;
  editorAPI: EditorAPI;
  editorStore: EditorStore;
}
