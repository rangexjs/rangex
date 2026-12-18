import type {
  EditorAPI,
  EditorSelection,
  GetInlineWrappableSegmentsResult,
  InlineComponent,
} from "@rangex/core";

import type { LinkConfigPort } from "#adapters/Link";
import type { LinkAttrs, LinkAttrValidators } from "#components/Link";
import type { ComponentLookup } from "#engine-links";

import type { ConfigureLinkInternals } from "../ConfigureLink-types";

export interface HandleLinkInsertionParams {
  configPort: LinkConfigPort;
  editorAPI: EditorAPI;
  componentLookup: ComponentLookup;
  attrValidators: LinkAttrValidators;
  internals: ConfigureLinkInternals;
}

export interface SetSelectionToLinkEndParams {
  link: InlineComponent;
  selection: EditorSelection;
}

export interface InsertAtCaretParams {
  configPort: LinkConfigPort;
  editorAPI: EditorAPI;
  text: string;
  attrs: LinkAttrs;
  internals: ConfigureLinkInternals;
}

export interface WrapWithLinkParams {
  configPort: LinkConfigPort;
  editorAPI: EditorAPI;
  segments: GetInlineWrappableSegmentsResult;
  attrs: LinkAttrs;
  internals: ConfigureLinkInternals;
}
