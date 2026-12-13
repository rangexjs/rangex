import type { ValidateComponentParams, ValidateComponentResult } from "#draft-validation";

import type { EmbedAttrValidators } from "../EmbedDOMAttrs";

export interface ValidateEmbedDraftParams extends ValidateComponentParams {
  attrValidators: EmbedAttrValidators;
}

export type ValidateEmbedDraftResult = ValidateComponentResult;
