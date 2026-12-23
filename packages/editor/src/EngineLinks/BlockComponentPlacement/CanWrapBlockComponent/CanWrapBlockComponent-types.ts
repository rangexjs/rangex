import type { ContentFlowNode, EditorAPI } from "@rangex/core";

import type { CanPlaceOption } from "../BlockComponentPlacement-types";

export interface CanWrapBlockComponentParams extends CanPlaceOption {
  editorAPI: EditorAPI;
  fromNode: ContentFlowNode;
  fromOffset: number;
  toNode: ContentFlowNode;
  toOffset: number;
}

export type CanWrapBlockComponentResult = boolean;
