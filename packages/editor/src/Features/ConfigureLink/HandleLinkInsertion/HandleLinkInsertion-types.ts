import type {
  EditorAPI,
  EditorSelection,
  GetInlineWrappableSegmentsResult,
  InlineComponent,
} from "@rangex/core";

import type { LinkConfigPort } from "#adapters/Link";
import type { LinkAttrs, LinkAttrValidators } from "#components/Link";
import type { ComponentLookup } from "#engine-links";

import type { InlineMenuTriggers } from "../../_Utilities";

export interface HandleLinkInsertionParams {
  configPort: LinkConfigPort;
  editorAPI: EditorAPI;
  componentLookup: ComponentLookup;
  attrValidators: LinkAttrValidators;
  inlineMenuTriggers: InlineMenuTriggers;
}

export interface SetSelectionToLinkEndParams {
  link: InlineComponent;
  selection: EditorSelection;
}

export interface InsertAtCaretParams {
  editorAPI: EditorAPI;
  text: string;
  attrs: LinkAttrs;
  inlineMenuTriggers: InlineMenuTriggers;
}

export interface WrapWithLinkParams {
  editorAPI: EditorAPI;
  segments: GetInlineWrappableSegmentsResult;
  text: string;
  attrs: LinkAttrs;
  inlineMenuTriggers: InlineMenuTriggers;
}
