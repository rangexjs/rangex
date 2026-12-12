import type { EditorAPI } from "@rangex/core";

import type { AdapterBus } from "#adapters";
import type { ComponentsStore } from "#components-store";

export interface ConfigureFeatureParams<ConfigPort> {
  adapterBus: AdapterBus;
  componentsStore: ComponentsStore;
  configPort: ConfigPort;
  editorAPI: EditorAPI;
}
