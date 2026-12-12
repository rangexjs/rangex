import type {
  CreateValidatorsByNameParams,
  CreateValidatorsByNameResult,
} from "./CreateValidatorsByName-types";

/*
 * Maps each component's name to its validator. Throws if a component is given more than once.
 */
export const createValidatorsByName = ({
  componentValidators,
}: CreateValidatorsByNameParams): CreateValidatorsByNameResult => {
  const validatorsByName: CreateValidatorsByNameResult = new Map();

  for (const { name, validate } of componentValidators) {
    if (validatorsByName.has(name)) {
      throw new Error(`${name} component is in the SnapshotSchema's components more than once.`);
    }

    validatorsByName.set(name, validate);
  }

  return validatorsByName;
};
