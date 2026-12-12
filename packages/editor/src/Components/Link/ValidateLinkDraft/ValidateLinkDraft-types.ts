import type { HTMLLayoutDraft, InlineComponentDraft } from "@rangex/core";

import type { ValidateComponentParams, ValidateComponentResult } from "#draft-validation";

import type { LinkAttrValidators } from "../LinkDOMAttrs";

export interface ValidateAnchorParams {
  componentDraft: InlineComponentDraft;
  htmlLayoutDraft: HTMLLayoutDraft;
  anchorAttrValidators: LinkAttrValidators["anchor"];
}

export type ValidateAnchorResult = ValidateComponentResult;

export interface ValidateLinkDraftParams extends ValidateComponentParams {
  attrValidators: LinkAttrValidators;
}

export type ValidateLinkDraftResult = ValidateComponentResult;
