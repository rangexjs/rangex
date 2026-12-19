import type { BlockComponent, EditorAPI, InlineComponent } from "@rangex/core";

import type { QuickActionsConfigPort } from "#adapters";
import type { AnchorPositionStyle } from "#engine-links";

export interface HandleQuickActionsAppearanceParams {
  configPort: QuickActionsConfigPort;
  component: BlockComponent | InlineComponent;
  editorAPI: EditorAPI;
  anchorStyle?: Omit<AnchorPositionStyle, "position-anchor" | "position">;
}
