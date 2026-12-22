import { validateComponentAttrsPatch } from "#dom-attrs";

import { linkAttrsShape, normalizeLinkAttrs } from "../LinkDOMAttrs";
import { validateLinkPlacement } from "../ValidateLinkPlacement";
import type {
  CollectMismatchesParams,
  CollectMismatchesResult,
  LinkParamsMismatches,
  ValidateLinkDisplayTextParams,
  ValidateLinkDisplayTextResult,
  ValidateLinkParamsParams,
  ValidateLinkParamsResult,
  ValidateLinkPartialParamsParams,
  ValidateLinkPartialParamsResult,
} from "./ValidateLinkParams-types";

/*
 * Puts the failed params' mismatches in one object by the param's name. Returns null when none of them failed.
 */
const collectMismatches = ({
  displayTextMismatch,
  attrsMismatch,
}: CollectMismatchesParams): CollectMismatchesResult => {
  const mismatches: LinkParamsMismatches = {};

  if (displayTextMismatch) {
    mismatches.displayText = displayTextMismatch;
  }

  if (attrsMismatch) {
    mismatches.attrs = attrsMismatch;
  }

  const failedParamNames = Object.keys(mismatches);

  if (failedParamNames.length > 0) {
    return mismatches;
  }

  return null;
};

/*
 * A display text is valid if it isn't empty. Returns the mismatch, or null when it's valid.
 */
export const validateLinkDisplayText = ({
  displayText,
}: ValidateLinkDisplayTextParams): ValidateLinkDisplayTextResult => {
  if (displayText === "") {
    return { reason: "must not be empty" };
  }

  return null;
};

/*
 * Validates every param a link is placed with, so a missing required attribute fails too. Returns every failed param's
 * mismatch by the param's name, or null when a link can be placed with them.
 */
export const validateLinkParams = ({
  attrValidators,
  displayText,
  attrs,
}: ValidateLinkParamsParams): ValidateLinkParamsResult => {
  const displayTextMismatch = validateLinkDisplayText({ displayText });
  const attrsMismatch = validateLinkPlacement({ attrValidators, attrs });

  const mismatches = collectMismatches({ displayTextMismatch, attrsMismatch });

  return mismatches;
};

/*
 * Validates only the given params: one left out isn't checked, and neither is an attribute left out of attrs. The
 * attributes are normalized first. Returns every failed param's mismatch by the param's name, or null when the given ones
 * are valid.
 */
export const validateLinkPartialParams = ({
  attrValidators,
  displayText,
  attrs,
}: ValidateLinkPartialParamsParams): ValidateLinkPartialParamsResult => {
  const displayTextMismatch =
    displayText === undefined ? null : validateLinkDisplayText({ displayText });

  const attrsMismatch =
    attrs === undefined
      ? null
      : validateComponentAttrsPatch({
          componentAttrsPatch: normalizeLinkAttrs(attrs),
          componentAttrsShape: linkAttrsShape,
          componentAttrValidators: attrValidators,
        });

  const mismatches = collectMismatches({ displayTextMismatch, attrsMismatch });

  return mismatches;
};
