import type { ValidateComponentParams, ValidateComponentResult } from "#draft-validation";

import type { ImageAttrValidators } from "../ImageDOMAttrs";

export interface ValidateImageDraftParams extends ValidateComponentParams {
  attrValidators: ImageAttrValidators;
}

export type ValidateImageDraftResult = ValidateComponentResult;
