import type { BlockComponent, EditorAPI } from "@rangex/core";

import type { QuickActionsConfigPort } from "#adapters";
import type { AnchorPositionStyle } from "#engine-links";

export interface HandleQuickActionsAppearanceParams {
  configPort: QuickActionsConfigPort;
  component: BlockComponent;
  editorAPI: EditorAPI;
  anchorStyle?: Omit<AnchorPositionStyle, "position">;
}
