import type { EditorAPI } from "@rangex/core";

import type { ListConfigPort } from "#adapters/List";
import type { EditorStore } from "#editor-store";
import type { ComponentLookup } from "#engine-links";

export interface HandleListSelectionStateParams {
  configPort: ListConfigPort;
  editorAPI: EditorAPI;
  editorStore: EditorStore;
  componentLookup: ComponentLookup;
}
