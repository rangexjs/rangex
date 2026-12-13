export interface TemplateVariableFieldMismatch {
  reason: string;
}

export interface ValidateTemplateVariableFieldNameParams {
  fieldName: string;
}

export type ValidateTemplateVariableFieldNameResult = TemplateVariableFieldMismatch | null;

export interface ValidateTemplateVariableFieldValueParams {
  value: string;
}

export type ValidateTemplateVariableFieldValueResult = TemplateVariableFieldMismatch | null;

export interface ValidateTemplateVariablePlacementParams {
  fieldName: string;
  fieldsConfig: Record<string, unknown>;
  storage: Record<string, string>;
}

export interface TemplateVariablePlacementMismatch {
  field: "fieldName";
  reason: string;
}

export type ValidateTemplateVariablePlacementResult = TemplateVariablePlacementMismatch | null;
