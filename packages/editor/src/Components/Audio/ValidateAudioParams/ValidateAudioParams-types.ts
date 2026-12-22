import type { FileId } from "#storage";

import type { FileIdMismatch } from "../../_Utilities";
import type {
  AudioAttrs,
  AudioAttrsMismatch,
  AudioAttrsPatch,
  AudioAttrValidators,
} from "../AudioDOMAttrs";

export interface AudioParamsMismatches {
  attrs?: AudioAttrsMismatch;
  fileId?: FileIdMismatch;
}

export interface ValidateAudioParamsParams {
  attrValidators: AudioAttrValidators;
  attrs: AudioAttrs;
  fileId: FileId;
}

export type ValidateAudioParamsResult = AudioParamsMismatches | null;

export interface ValidateAudioPartialParamsParams {
  attrValidators: AudioAttrValidators;
  attrs?: AudioAttrsPatch;
  fileId?: FileId;
}

export type ValidateAudioPartialParamsResult = AudioParamsMismatches | null;
