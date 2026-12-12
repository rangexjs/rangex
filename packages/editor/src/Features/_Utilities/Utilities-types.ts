import type { EditorAPI } from "@rangex/core";

import type { ComponentsStore } from "#components-store";

export interface ConfigureFeatureParams<ConfigPort> {
  componentsStore: ComponentsStore;
  configPort: ConfigPort;
  editorAPI: EditorAPI;
}
