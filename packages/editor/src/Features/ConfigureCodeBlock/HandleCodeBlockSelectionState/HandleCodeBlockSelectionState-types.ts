import type { EditorAPI } from "@rangex/core";

import type { CodeBlockConfigPort } from "#adapters/CodeBlock";
import type { ComponentLookup } from "#engine-links";

export interface HandleCodeBlockSelectionStateParams {
  configPort: CodeBlockConfigPort;
  editorAPI: EditorAPI;
  componentLookup: ComponentLookup;
}
