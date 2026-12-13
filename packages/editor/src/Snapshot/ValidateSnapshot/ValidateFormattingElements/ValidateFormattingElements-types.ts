import type { RootEditableDraft } from "@rangex/core";

import type { ValidateComponentResult } from "#draft-validation";

export interface ValidateFormattingElementsParams {
  rootEditableDraft: RootEditableDraft;
}

export type ValidateFormattingElementsResult = ValidateComponentResult;
