import type { ComponentDraft, HTMLLayoutDraft } from "@rangex/core";

import type { ValidateComponentParams, ValidateComponentResult } from "#draft-validation";

import type { AccordionItemAttrValidators } from "../AccordionItemDOMAttrs";

export interface ValidateSummaryParams {
  componentDraft: ComponentDraft;
  htmlLayoutDraft: HTMLLayoutDraft;
}

export type ValidateSummaryResult = ValidateComponentResult;

export interface ValidateDetailsParams {
  componentDraft: ComponentDraft;
  htmlLayoutDraft: HTMLLayoutDraft;
  attrValidators: AccordionItemAttrValidators;
}

export type ValidateDetailsResult = ValidateComponentResult;

export interface ValidateAccordionItemDraftParams extends ValidateComponentParams {
  attrValidators: AccordionItemAttrValidators;
}

export type ValidateAccordionItemDraftResult = ValidateComponentResult;
