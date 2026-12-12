import type {
  ValidateComponentParams,
  ValidateComponentResult,
  ValidateStorageFn,
} from "#draft-validation";

import type { TemplateVariableStorage } from "../TemplateVariableStorage";

export interface ValidateTemplateVariableDraftParams extends ValidateComponentParams {
  validateStorage: ValidateStorageFn<TemplateVariableStorage> | undefined;
}

export type ValidateTemplateVariableDraftResult = ValidateComponentResult;
