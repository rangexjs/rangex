import type { TemplateVariableId } from "#storage";

export type TemplateVariableStorage = {
  id: TemplateVariableId;
  fieldName: string;
};

export interface CreateTemplateVariableStorageParams {
  fieldName: string;
}

export type CreateTemplateVariableStorageResult = TemplateVariableStorage;
