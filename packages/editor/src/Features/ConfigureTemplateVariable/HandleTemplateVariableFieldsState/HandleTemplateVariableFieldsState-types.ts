import type { EditorAPI } from "@rangex/core";

import type { TemplateVariableConfigPort } from "#adapters/TemplateVariable";
import type { EditorStore } from "#editor-store";
import type { Emitter } from "#utilities";

export interface HandleTemplateVariableFieldsStateParams {
  configPort: TemplateVariableConfigPort;
  editorAPI: EditorAPI;
  editorStore: EditorStore;
  fieldsChangeEmitter: Emitter<() => void>;
}
