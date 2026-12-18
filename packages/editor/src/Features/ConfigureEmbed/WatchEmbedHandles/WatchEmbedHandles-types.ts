import type { EditorAPI } from "@rangex/core";

import type { EmbedConfigPort } from "#adapters/Embed";
import type { ComponentsStore } from "#components-store";
import type { EmbedAttrValidators } from "#components/Embed";
import type { BlockComponentPlacement } from "#engine-links";

export interface WatchEmbedHandlesParams {
  configPort: EmbedConfigPort;
  editorAPI: EditorAPI;
  componentsStore: ComponentsStore;
  blockComponentPlacement: BlockComponentPlacement;
  attrValidators: EmbedAttrValidators;
}

export type WatchEmbedHandlesResult = () => void;
