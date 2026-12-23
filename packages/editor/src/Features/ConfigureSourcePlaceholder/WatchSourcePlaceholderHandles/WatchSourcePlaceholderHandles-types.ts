import type { BlockComponent, EditorAPI } from "@rangex/core";

import type {
  SourcePlaceholderConfigPort,
  SourcePlacementParams,
} from "#adapters/SourcePlaceholder";
import type { ComponentsStore } from "#components-store";

export interface WatchSourcePlaceholderHandlesParams {
  componentsStore: ComponentsStore;
  configPort: SourcePlaceholderConfigPort;
  editorAPI: EditorAPI;
}

export type WatchSourcePlaceholderHandlesResult = () => void;

export interface ReplacePlaceholderParams {
  component: BlockComponent;
  editorAPI: EditorAPI;
  sourcePlacementParams: SourcePlacementParams;
}
