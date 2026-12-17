import type { EditorAPI } from "@rangex/core";

import type { TemplateVariableConfigPort } from "#adapters/TemplateVariable";
import type { EditorStore } from "#editor-store";

export interface HandleTemplateVariablePlacementStateParams {
  configPort: TemplateVariableConfigPort;
  editorAPI: EditorAPI;
  editorStore: EditorStore;
}
