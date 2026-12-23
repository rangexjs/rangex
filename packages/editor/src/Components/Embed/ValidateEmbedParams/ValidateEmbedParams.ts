import { validateComponentAttrs, validateComponentAttrsPatch } from "#dom-attrs";

import { collectMismatches } from "../../_Utilities";
import { embedAttrsShape } from "../EmbedDOMAttrs";
import type {
  EmbedParamsMismatches,
  ValidateEmbedParamsParams,
  ValidateEmbedParamsResult,
  ValidateEmbedPartialParamsParams,
  ValidateEmbedPartialParamsResult,
} from "./ValidateEmbedParams-types";

/*
 * Validates every param an embed is placed with, so a missing required attribute fails too. Returns
 * every failed param's mismatch by the param's name, or null when an embed can be placed with them.
 */
export const validateEmbedParams = ({
  attrValidators,
  attrs,
}: ValidateEmbedParamsParams): ValidateEmbedParamsResult => {
  const attrsMismatch = validateComponentAttrs({
    componentAttrs: attrs,
    componentAttrsShape: embedAttrsShape,
    componentAttrValidators: attrValidators,
  });

  const mismatches = collectMismatches<EmbedParamsMismatches>({ attrs: attrsMismatch });

  return mismatches;
};

/*
 * Validates only the given params: one left out isn't checked, and neither is an attribute left out of attrs. Returns
 * every failed param's mismatch by the param's name, or null when the given ones are valid.
 */
export const validateEmbedPartialParams = ({
  attrValidators,
  attrs,
}: ValidateEmbedPartialParamsParams): ValidateEmbedPartialParamsResult => {
  const attrsMismatch =
    attrs === undefined
      ? null
      : validateComponentAttrsPatch({
          componentAttrsPatch: attrs,
          componentAttrsShape: embedAttrsShape,
          componentAttrValidators: attrValidators,
        });

  const mismatches = collectMismatches<EmbedParamsMismatches>({ attrs: attrsMismatch });

  return mismatches;
};
