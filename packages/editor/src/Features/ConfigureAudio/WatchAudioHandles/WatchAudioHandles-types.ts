import type { EditorAPI } from "@rangex/core";

import type { AudioConfigPort } from "#adapters/Audio";
import type { ComponentsStore } from "#components-store";
import type { AudioAttrValidators } from "#components/Audio";
import type { EditorStore } from "#editor-store";
import type { BlockComponentPlacement } from "#engine-links";

export interface WatchAudioHandlesParams {
  configPort: AudioConfigPort;
  editorAPI: EditorAPI;
  editorStore: EditorStore;
  componentsStore: ComponentsStore;
  blockComponentPlacement: BlockComponentPlacement;
  attrValidators: AudioAttrValidators;
}

export type WatchAudioHandlesResult = () => void;
