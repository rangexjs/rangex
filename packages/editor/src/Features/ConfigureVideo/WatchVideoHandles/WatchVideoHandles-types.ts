import type { EditorAPI } from "@rangex/core";

import type { VideoConfigPort } from "#adapters/Video";
import type { ComponentsStore } from "#components-store";
import type { VideoAttrValidators } from "#components/Video";
import type { EditorStore } from "#editor-store";
import type { BlockComponentPlacement } from "#engine-links";

export interface WatchVideoHandlesParams {
  configPort: VideoConfigPort;
  editorAPI: EditorAPI;
  editorStore: EditorStore;
  componentsStore: ComponentsStore;
  blockComponentPlacement: BlockComponentPlacement;
  attrValidators: VideoAttrValidators;
}

export type WatchVideoHandlesResult = () => void;
