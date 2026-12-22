import { isTemplateVariableFieldValue, maxTemplateVariableFieldValueLength } from "#storage";

import type {
  ValidateTemplateVariableFieldValueParams,
  ValidateTemplateVariableFieldValueResult,
} from "./ValidateTemplateVariableFieldValue-types";

/*
 * Validates a field's value: it must not be empty, and it's checked by the storage's rule (see
 * isTemplateVariableFieldValue). Returns the mismatch, or null when it's valid.
 */
export const validateTemplateVariableFieldValue = ({
  value,
}: ValidateTemplateVariableFieldValueParams): ValidateTemplateVariableFieldValueResult => {
  if (value === "") {
    return { reason: "must not be empty" };
  }

  if (!isTemplateVariableFieldValue(value)) {
    return {
      reason: `must be at most ${maxTemplateVariableFieldValueLength} characters long`,
    };
  }

  return null;
};
