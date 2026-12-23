import { validateComponentAttrs, validateComponentAttrsPatch } from "#dom-attrs";

import { collectMismatches, validateFileId } from "../../_Utilities";
import { audioAttrsShape } from "../AudioDOMAttrs";
import type {
  AudioParamsMismatches,
  ValidateAudioParamsParams,
  ValidateAudioParamsResult,
  ValidateAudioPartialParamsParams,
  ValidateAudioPartialParamsResult,
} from "./ValidateAudioParams-types";

/*
 * Validates every param an audio is placed with, so a missing required attribute fails too. Returns every failed param's
 * mismatch by the param's name, or null when an audio can be placed with them.
 */
export const validateAudioParams = ({
  attrValidators,
  attrs,
  fileId,
}: ValidateAudioParamsParams): ValidateAudioParamsResult => {
  const attrsMismatch = validateComponentAttrs({
    componentAttrs: attrs,
    componentAttrsShape: audioAttrsShape,
    componentAttrValidators: attrValidators,
  });

  const fileIdMismatch = validateFileId({ fileId });

  const mismatches = collectMismatches<AudioParamsMismatches>({
    attrs: attrsMismatch,
    fileId: fileIdMismatch,
  });

  return mismatches;
};

/*
 * Validates only the given params: one left out isn't checked, and neither is an attribute left out of attrs. Returns
 * every failed param's mismatch by the param's name, or null when the given ones are valid.
 */
export const validateAudioPartialParams = ({
  attrValidators,
  attrs,
  fileId,
}: ValidateAudioPartialParamsParams): ValidateAudioPartialParamsResult => {
  const attrsMismatch =
    attrs === undefined
      ? null
      : validateComponentAttrsPatch({
          componentAttrsPatch: attrs,
          componentAttrsShape: audioAttrsShape,
          componentAttrValidators: attrValidators,
        });

  const fileIdMismatch = fileId === undefined ? null : validateFileId({ fileId });

  const mismatches = collectMismatches<AudioParamsMismatches>({
    attrs: attrsMismatch,
    fileId: fileIdMismatch,
  });

  return mismatches;
};
