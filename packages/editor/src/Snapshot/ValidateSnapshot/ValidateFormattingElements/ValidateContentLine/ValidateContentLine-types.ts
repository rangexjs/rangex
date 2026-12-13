import type { ContentLineDraft } from "@rangex/core";

import type { ValidateComponentResult } from "#draft-validation";

export interface ValidateContentLineParams {
  contentLineDraft: ContentLineDraft;
}

export type ValidateContentLineResult = ValidateComponentResult;
