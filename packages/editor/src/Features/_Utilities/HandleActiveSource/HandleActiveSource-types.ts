import type { BlockComponent, EditorAPI } from "@rangex/core";

import type { QuickActionsConfigPort } from "#adapters";

export interface ActiveSourceInternals {
  // Kept, because a removed component has no anchor name anymore
  anchorName: string | null;
}

export interface SetActiveSourceParams {
  editorAPI: EditorAPI;
  component: BlockComponent;
  internals: ActiveSourceInternals;
}

export interface UnsetActiveSourceParams {
  editorAPI: EditorAPI;
  internals: ActiveSourceInternals;
}

export interface HandleActiveSourceParams<AnchorName extends string> {
  configPort: QuickActionsConfigPort<AnchorName>;
  component: BlockComponent;
  editorAPI: EditorAPI;
}
