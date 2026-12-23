import { validateComponentAttrs, validateComponentAttrsPatch } from "#dom-attrs";

import { collectMismatches, validateFileId } from "../../_Utilities";
import { imageAttrsShape } from "../ImageDOMAttrs";
import type {
  ImageParamsMismatches,
  ValidateImageParamsParams,
  ValidateImageParamsResult,
  ValidateImagePartialParamsParams,
  ValidateImagePartialParamsResult,
} from "./ValidateImageParams-types";

/*
 * Validates every param an image is placed with, so a missing required attribute fails too. Returns every failed param's
 * mismatch by the param's name, or null when an image can be placed with them.
 */
export const validateImageParams = ({
  attrValidators,
  attrs,
  fileId,
}: ValidateImageParamsParams): ValidateImageParamsResult => {
  const attrsMismatch = validateComponentAttrs({
    componentAttrs: attrs,
    componentAttrsShape: imageAttrsShape,
    componentAttrValidators: attrValidators,
  });

  const fileIdMismatch = validateFileId({ fileId });

  const mismatches = collectMismatches<ImageParamsMismatches>({
    attrs: attrsMismatch,
    fileId: fileIdMismatch,
  });

  return mismatches;
};

/*
 * Validates only the given params: one left out isn't checked, and neither is an attribute left out of attrs. Returns
 * every failed param's mismatch by the param's name, or null when the given ones are valid.
 */
export const validateImagePartialParams = ({
  attrValidators,
  attrs,
  fileId,
}: ValidateImagePartialParamsParams): ValidateImagePartialParamsResult => {
  const attrsMismatch =
    attrs === undefined
      ? null
      : validateComponentAttrsPatch({
          componentAttrsPatch: attrs,
          componentAttrsShape: imageAttrsShape,
          componentAttrValidators: attrValidators,
        });

  const fileIdMismatch = fileId === undefined ? null : validateFileId({ fileId });

  const mismatches = collectMismatches<ImageParamsMismatches>({
    attrs: attrsMismatch,
    fileId: fileIdMismatch,
  });

  return mismatches;
};
