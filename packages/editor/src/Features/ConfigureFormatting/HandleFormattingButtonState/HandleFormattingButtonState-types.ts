import type { EditorAPI } from "@rangex/core";

import type { FormattingConfigPort, FormattingState } from "#adapters/Formatting";
import type { EditorStore } from "#editor-store";

export interface GetFormattingStateParams {
  editorAPI: EditorAPI;
}

export type GetFormattingStateResult = FormattingState;

export interface HandleFormattingButtonStateParams {
  configPort: FormattingConfigPort;
  editorAPI: EditorAPI;
  editorStore: EditorStore;
}
