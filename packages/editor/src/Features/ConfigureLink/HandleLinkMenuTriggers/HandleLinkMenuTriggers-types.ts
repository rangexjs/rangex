import type { EditorAPI } from "@rangex/core";

import type { LinkConfigPort } from "#adapters/Link";
import type { ComponentLookup } from "#engine-links";

import type { LinkHandles } from "../WatchLinkHandles";

export interface HandleLinkMenuTriggersParams {
  configPort: LinkConfigPort;
  editorAPI: EditorAPI;
  componentLookup: ComponentLookup;
  linkHandles: LinkHandles;
}

export interface RegisterClickParams extends HandleLinkMenuTriggersParams {}

export interface RegisterSelectionChangeParams extends HandleLinkMenuTriggersParams {}
