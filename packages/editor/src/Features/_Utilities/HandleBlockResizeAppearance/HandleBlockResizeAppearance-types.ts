import type { BlockComponent, EditorAPI } from "@rangex/core";

import type { BlockResizeConfigPort } from "#adapters";
import type { ComponentName } from "#constants";
import type { EditorStore } from "#editor-store";
import type { Anchors } from "#engine-links";

export interface HandleBlockResizeAppearanceParams<AnchorName extends string> {
  blockResize: BlockResizeConfigPort<AnchorName>;
  editorAPI: EditorAPI;
  editorStore: EditorStore;
  componentName: ComponentName;
  getAnchors: (blockComponent: BlockComponent) => Anchors<AnchorName>;
}
