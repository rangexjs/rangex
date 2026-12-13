import type { ValidateStorageFn } from "#draft-validation";

import type { ComponentSchema } from "../../_Utilities";
import type { templateVariableDefinition } from "../TemplateVariableDefinition";
import type { TemplateVariableStorage } from "../TemplateVariableStorage";

export interface TemplateVariableSchema extends ComponentSchema<
  typeof templateVariableDefinition.inlineComponent.name
> {}

export interface CreateTemplateVariableSchemaParams {
  validateStorage?: ValidateStorageFn<TemplateVariableStorage>;
}

export type CreateTemplateVariableSchemaResult = TemplateVariableSchema;
