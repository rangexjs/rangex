import type { EditorAPI } from "@rangex/core";

import type { ComponentLookup } from "#engine-links";

import type { InlineMenuTriggers } from "../../_Utilities";

export interface HandleLinkShortcutParams {
  editorAPI: EditorAPI;
  componentLookup: ComponentLookup;
  inlineMenuTriggers: InlineMenuTriggers;
}
