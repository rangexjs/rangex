export interface TemplateVariableFieldValueMismatch {
  reason: string;
}

export interface ValidateTemplateVariableFieldValueParams {
  value: string;
}

export type ValidateTemplateVariableFieldValueResult = TemplateVariableFieldValueMismatch | null;
