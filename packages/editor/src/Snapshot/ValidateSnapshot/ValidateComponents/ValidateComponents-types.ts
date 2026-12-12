import type { RootEditableDraft } from "@rangex/core";

import type { ValidateComponentResult } from "#draft-validation";

import type { ValidatorsByName } from "../CreateValidatorsByName";

export interface ValidateComponentsParams {
  rootEditableDraft: RootEditableDraft;
  validatorsByName: ValidatorsByName;
}

export type ValidateComponentsResult = ValidateComponentResult;
