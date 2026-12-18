import type { EditorAPI } from "@rangex/core";

import type { ComponentsStore } from "#components-store";
import type { EditorStore } from "#editor-store";

export interface ConfigureFeatureParams<ConfigPort> {
  componentsStore: ComponentsStore;
  editorStore: EditorStore;
  configPort: ConfigPort;
  editorAPI: EditorAPI;
}
