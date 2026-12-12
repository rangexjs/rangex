import type { ValidateComponentParams, ValidateComponentResult } from "#draft-validation";

import type { VideoAttrValidators } from "../VideoDOMAttrs";

export interface ValidateVideoDraftParams extends ValidateComponentParams {
  attrValidators: VideoAttrValidators;
}

export type ValidateVideoDraftResult = ValidateComponentResult;
