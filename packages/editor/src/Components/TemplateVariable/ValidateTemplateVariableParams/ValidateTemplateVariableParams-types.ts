export interface TemplateVariableParamMismatch {
  reason: string;
}

export interface TemplateVariableParamsMismatches {
  fieldName?: TemplateVariableParamMismatch;
}

export interface ValidateTemplateVariableFieldNameParams {
  fieldName: string;
  fieldsConfig: Record<string, unknown>;
  storage: Record<string, string>;
}

export type ValidateTemplateVariableFieldNameResult = TemplateVariableParamMismatch | null;

export interface ValidateTemplateVariableParamsParams {
  fieldName: string;
  fieldsConfig: Record<string, unknown>;
  storage: Record<string, string>;
}

export type ValidateTemplateVariableParamsResult = TemplateVariableParamsMismatches | null;

export interface ValidateTemplateVariablePartialParamsParams {
  fieldName?: string;
  fieldsConfig: Record<string, unknown>;
  storage: Record<string, string>;
}

export type ValidateTemplateVariablePartialParamsResult = TemplateVariableParamsMismatches | null;
