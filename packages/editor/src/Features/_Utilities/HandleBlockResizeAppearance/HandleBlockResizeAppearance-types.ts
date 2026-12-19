import type { BlockComponent, EditorAPI } from "@rangex/core";

import type { BlockResizeConfigPort } from "#adapters";
import type { ComponentName } from "#constants";
import type { Anchors } from "#engine-links";

export interface HandleBlockResizeAppearanceParams<AnchorName extends string> {
  blockResize: BlockResizeConfigPort<AnchorName>;
  editorAPI: EditorAPI;
  componentName: ComponentName;
  getAnchors: (blockComponent: BlockComponent) => Anchors<AnchorName>;
}
