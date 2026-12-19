import type { EditorAPI, InlineComponent } from "@rangex/core";

import type { LinkConfigHandle, LinkConfigPort } from "#adapters/Link";
import type { LinkAttrValidators } from "#components/Link";

import type { InlineMenuTriggers } from "../../_Utilities";

export interface WatchLinkHandlesParams {
  configPort: LinkConfigPort;
  editorAPI: EditorAPI;
  attrValidators: LinkAttrValidators;
  inlineMenuTriggers: InlineMenuTriggers;
}

export type WatchLinkHandlesResult = () => void;

export interface HandleLinkDisplayTextParams {
  configHandle: LinkConfigHandle;
  component: InlineComponent;
  editorAPI: EditorAPI;
}
