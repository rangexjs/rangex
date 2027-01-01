import type { EditorAPI } from "@rangex/core";

export interface CollectShadowRootsParams {
  editorAPI: EditorAPI;
}

export type CollectShadowRootsResult = ShadowRoot[];
