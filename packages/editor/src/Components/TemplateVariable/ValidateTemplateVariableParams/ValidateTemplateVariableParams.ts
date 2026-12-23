import { collectMismatches } from "../../_Utilities";
import type {
  TemplateVariableParamsMismatches,
  ValidateTemplateVariableFieldNameParams,
  ValidateTemplateVariableFieldNameResult,
  ValidateTemplateVariableParamsParams,
  ValidateTemplateVariableParamsResult,
  ValidateTemplateVariablePartialParamsParams,
  ValidateTemplateVariablePartialParamsResult,
} from "./ValidateTemplateVariableParams-types";

/*
 * A field name is valid if it's declared in fieldsConfig, and the field has a stored value to display. Returns the
 * mismatch, or null when it's valid.
 */
export const validateTemplateVariableFieldName = ({
  fieldName,
  fieldsConfig,
  storage,
}: ValidateTemplateVariableFieldNameParams): ValidateTemplateVariableFieldNameResult => {
  if (!Object.hasOwn(fieldsConfig, fieldName)) {
    return { reason: "must be declared in fieldsConfig" };
  }

  if (!(Object.hasOwn(storage, fieldName) && storage[fieldName])) {
    return { reason: "must have a stored value" };
  }

  return null;
};

/*
 * Validates every param a template variable is placed with, by the declared fields and their stored values. Returns
 * every failed param's mismatch by the param's name, or null when a template variable can be placed with them.
 */
export const validateTemplateVariableParams = ({
  fieldName,
  fieldsConfig,
  storage,
}: ValidateTemplateVariableParamsParams): ValidateTemplateVariableParamsResult => {
  const fieldNameMismatch = validateTemplateVariableFieldName({ fieldName, fieldsConfig, storage });

  const mismatches = collectMismatches<TemplateVariableParamsMismatches>({
    fieldName: fieldNameMismatch,
  });

  return mismatches;
};

/*
 * Validates only the given params, by the declared fields and their stored values: one left out isn't checked. Returns
 * every failed param's mismatch by the param's name, or null when the given ones are valid.
 */
export const validateTemplateVariablePartialParams = ({
  fieldName,
  fieldsConfig,
  storage,
}: ValidateTemplateVariablePartialParamsParams): ValidateTemplateVariablePartialParamsResult => {
  const fieldNameMismatch =
    fieldName === undefined
      ? null
      : validateTemplateVariableFieldName({ fieldName, fieldsConfig, storage });

  const mismatches = collectMismatches<TemplateVariableParamsMismatches>({
    fieldName: fieldNameMismatch,
  });

  return mismatches;
};
