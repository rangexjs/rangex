import type { CreateRootEditableParams, RootEditable } from "@rangex/core";

import type { RootTypes } from "../RootDefinitions";
import type { RootAttrs } from "../RootDOMAttrs";

export interface CreateRichTextRootParams {
  type: RootTypes["richText"];
  attrs?: RootAttrs;
  childNodes?: CreateRootEditableParams["childNodes"];
}

export type CreateRootParams = CreateRichTextRootParams;

export type CreateRootResult = RootEditable;
