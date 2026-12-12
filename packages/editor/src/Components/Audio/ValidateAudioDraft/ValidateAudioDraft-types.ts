import type { ValidateComponentParams, ValidateComponentResult } from "#draft-validation";

import type { AudioAttrValidators } from "../AudioDOMAttrs";

export interface ValidateAudioDraftParams extends ValidateComponentParams {
  attrValidators: AudioAttrValidators;
}

export type ValidateAudioDraftResult = ValidateComponentResult;
