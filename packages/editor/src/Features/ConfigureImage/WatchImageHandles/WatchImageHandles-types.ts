import type { EditorAPI } from "@rangex/core";

import type { ImageConfigPort } from "#adapters/Image";
import type { ComponentsStore } from "#components-store";
import type { ImageAttrValidators } from "#components/Image";
import type { EditorStore } from "#editor-store";
import type { BlockComponentPlacement } from "#engine-links";

export interface WatchImageHandlesParams {
  configPort: ImageConfigPort;
  editorAPI: EditorAPI;
  editorStore: EditorStore;
  componentsStore: ComponentsStore;
  blockComponentPlacement: BlockComponentPlacement;
  attrValidators: ImageAttrValidators;
}

export type WatchImageHandlesResult = () => void;
