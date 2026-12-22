import type {
  LinkAttrs,
  LinkAttrsMismatch,
  LinkAttrsPatch,
  LinkAttrValidators,
} from "../LinkDOMAttrs";

export interface LinkDisplayTextMismatch {
  reason: string;
}

export interface LinkParamsMismatches {
  displayText?: LinkDisplayTextMismatch;
  attrs?: LinkAttrsMismatch;
}

export interface CollectMismatchesParams {
  displayTextMismatch: LinkDisplayTextMismatch | null;
  attrsMismatch: LinkAttrsMismatch | null;
}

export type CollectMismatchesResult = LinkParamsMismatches | null;

export interface ValidateLinkDisplayTextParams {
  displayText: string;
}

export type ValidateLinkDisplayTextResult = LinkDisplayTextMismatch | null;

export interface ValidateLinkParamsParams {
  attrValidators: LinkAttrValidators;
  displayText: string;
  attrs: LinkAttrs;
}

export type ValidateLinkParamsResult = LinkParamsMismatches | null;

export interface ValidateLinkPartialParamsParams {
  attrValidators: LinkAttrValidators;
  displayText?: string;
  attrs?: LinkAttrsPatch;
}

export type ValidateLinkPartialParamsResult = LinkParamsMismatches | null;
