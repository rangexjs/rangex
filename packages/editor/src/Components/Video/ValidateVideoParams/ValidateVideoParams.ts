import { validateComponentAttrs, validateComponentAttrsPatch } from "#dom-attrs";

import { collectMismatches, validateFileId } from "../../_Utilities";
import { videoAttrsShape } from "../VideoDOMAttrs";
import type {
  ValidateVideoParamsParams,
  ValidateVideoParamsResult,
  ValidateVideoPartialParamsParams,
  ValidateVideoPartialParamsResult,
  VideoParamsMismatches,
} from "./ValidateVideoParams-types";

/*
 * Validates every param a video is placed with, so a missing required attribute fails too. Returns every failed param's
 * mismatch by the param's name, or null when a video can be placed with them.
 */
export const validateVideoParams = ({
  attrValidators,
  attrs,
  fileId,
}: ValidateVideoParamsParams): ValidateVideoParamsResult => {
  const attrsMismatch = validateComponentAttrs({
    componentAttrs: attrs,
    componentAttrsShape: videoAttrsShape,
    componentAttrValidators: attrValidators,
  });

  const fileIdMismatch = validateFileId({ fileId });

  const mismatches = collectMismatches<VideoParamsMismatches>({
    attrs: attrsMismatch,
    fileId: fileIdMismatch,
  });

  return mismatches;
};

/*
 * Validates only the given params: one left out isn't checked, and neither is an attribute left out of attrs. Returns
 * every failed param's mismatch by the param's name, or null when the given ones are valid.
 */
export const validateVideoPartialParams = ({
  attrValidators,
  attrs,
  fileId,
}: ValidateVideoPartialParamsParams): ValidateVideoPartialParamsResult => {
  const attrsMismatch =
    attrs === undefined
      ? null
      : validateComponentAttrsPatch({
          componentAttrsPatch: attrs,
          componentAttrsShape: videoAttrsShape,
          componentAttrValidators: attrValidators,
        });

  const fileIdMismatch = fileId === undefined ? null : validateFileId({ fileId });

  const mismatches = collectMismatches<VideoParamsMismatches>({
    attrs: attrsMismatch,
    fileId: fileIdMismatch,
  });

  return mismatches;
};
