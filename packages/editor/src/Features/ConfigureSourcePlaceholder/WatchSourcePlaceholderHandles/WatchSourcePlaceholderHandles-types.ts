import type { BlockComponent, BlockComponentLine, EditorAPI } from "@rangex/core";

import type {
  SourcePlaceholderConfigPort,
  SourcePlacementParams,
} from "#adapters/SourcePlaceholder";
import type { ComponentsStore } from "#components-store";
import type { BlockComponentPlacement } from "#engine-links";

export interface WatchSourcePlaceholderHandlesParams {
  componentsStore: ComponentsStore;
  configPort: SourcePlaceholderConfigPort;
  editorAPI: EditorAPI;
  blockComponentPlacement: BlockComponentPlacement;
}

export type WatchSourcePlaceholderHandlesResult = () => void;

export interface ReplacePlaceholderParams {
  blockComponent: BlockComponent;
  sourcePlacementParams: SourcePlacementParams;
}

export interface InsertSourceComponentParams {
  blockComponentPlacement: BlockComponentPlacement;
  sourcePlacementParams: SourcePlacementParams;
}

export type InsertSourceComponentResult = BlockComponentLine;
