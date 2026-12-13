import type { ComponentValidator, ValidateComponentFn } from "#draft-validation";

export interface CreateValidatorsByNameParams {
  componentValidators: ComponentValidator[];
}

export type ValidatorsByName = Map<string, ValidateComponentFn>;

export type CreateValidatorsByNameResult = ValidatorsByName;
