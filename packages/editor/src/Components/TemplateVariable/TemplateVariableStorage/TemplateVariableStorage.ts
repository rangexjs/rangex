import { isTemplateVariableFieldName, templateVariableId, validateStorage } from "#storage";
import { type JSONPattern, matchJSON } from "#utilities";

import type {
  CreateTemplateVariableStorageParams,
  CreateTemplateVariableStorageResult,
  TemplateVariableStorage,
} from "./TemplateVariableStorage-types";

/*
 * The TemplateVariable's storage, every field checked: any other field, or a value of the wrong type, doesn't match.
 */
export const templateVariableStoragePattern = {
  id: templateVariableId,
  fieldName: isTemplateVariableFieldName,
} satisfies JSONPattern<TemplateVariableStorage>;

/*
 * Matches a value against templateVariableStoragePattern, returning the first mismatch or null.
 */
export const matchTemplateVariableStorage = (storage: unknown) => {
  return matchJSON({ value: storage, pattern: templateVariableStoragePattern });
};

export const isTemplateVariableStorage = (storage: unknown): storage is TemplateVariableStorage => {
  const mismatch = matchTemplateVariableStorage(storage);

  return !mismatch;
};

export const validateTemplateVariableStorage = (
  storage: unknown,
): storage is TemplateVariableStorage => {
  return validateStorage(storage, isTemplateVariableStorage);
};

export const createTemplateVariableStorage = ({
  fieldName,
}: CreateTemplateVariableStorageParams): CreateTemplateVariableStorageResult => {
  return {
    id: templateVariableId,
    fieldName,
  };
};
