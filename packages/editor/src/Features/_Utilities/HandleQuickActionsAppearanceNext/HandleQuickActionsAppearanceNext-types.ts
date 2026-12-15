import type { BlockComponent, EditorAPI } from "@rangex/core";

import type { QuickActionsConfigPortNext } from "#adapters";
import type { AnchorPositionStyle } from "#engine-links";

export interface HandleQuickActionsAppearanceNextParams {
  configPort: QuickActionsConfigPortNext;
  component: BlockComponent;
  editorAPI: EditorAPI;
  anchorStyle?: Omit<AnchorPositionStyle, "position">;
}
