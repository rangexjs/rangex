import type { BlockComponent, EditorAPI, InlineComponent } from "@rangex/core";

import type { QuickActionsConfigPort } from "#adapters";
import type { Anchors } from "#engine-links";

export interface HandleQuickActionsAppearanceParams<AnchorName extends string> {
  configPort: QuickActionsConfigPort<AnchorName>;
  component: BlockComponent | InlineComponent;
  editorAPI: EditorAPI;
  getAnchors: () => Anchors<AnchorName>;
}
