import type { EditorAPI, InlineComponent } from "@rangex/core";

import type {
  TemplateVariableConfigHandle,
  TemplateVariableConfigPort,
} from "#adapters/TemplateVariable";
import type { EditorStore } from "#editor-store";

export interface WatchTemplateVariableHandlesParams {
  configPort: TemplateVariableConfigPort;
  editorAPI: EditorAPI;
  editorStore: EditorStore;
}

export type WatchTemplateVariableHandlesResult = () => void;

export interface HandleTemplateVariableStatesParams {
  configHandle: TemplateVariableConfigHandle;
  component: InlineComponent;
  editorAPI: EditorAPI;
  editorStore: EditorStore;
}
