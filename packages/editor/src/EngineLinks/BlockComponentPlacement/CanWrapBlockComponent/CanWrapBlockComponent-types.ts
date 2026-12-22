import type { ContentFlowNode, EditorAPI } from "@rangex/core";

import type { CanPlaceOptions } from "../BlockComponentPlacement-types";

export interface CanWrapBlockComponentParams extends CanPlaceOptions {
  editorAPI: EditorAPI;
  fromNode: ContentFlowNode;
  fromOffset: number;
  toNode: ContentFlowNode;
  toOffset: number;
}

export type CanWrapBlockComponentResult = boolean;
