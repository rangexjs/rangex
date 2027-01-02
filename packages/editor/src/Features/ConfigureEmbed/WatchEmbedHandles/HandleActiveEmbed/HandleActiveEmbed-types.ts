import type { BlockComponent, EditorAPI } from "@rangex/core";

import type { EmbedConfigHandle } from "#adapters/Embed";

export interface ActiveEmbedInternals {
  // Kept, because a removed embed has no anchor name anymore
  anchorName: string | null;
}

export interface SetActiveEmbedParams {
  editorAPI: EditorAPI;
  component: BlockComponent;
  internals: ActiveEmbedInternals;
}

export interface UnsetActiveEmbedParams {
  editorAPI: EditorAPI;
  internals: ActiveEmbedInternals;
}

export interface HandleActiveEmbedParams {
  configHandle: EmbedConfigHandle;
  component: BlockComponent;
  editorAPI: EditorAPI;
}
