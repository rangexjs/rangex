import { templateVariableDefinition } from "../TemplateVariableDefinition";
import { validateTemplateVariableDraft } from "../ValidateTemplateVariableDraft";
import type {
  CreateTemplateVariableSchemaParams,
  CreateTemplateVariableSchemaResult,
  TemplateVariableSchema,
} from "./TemplateVariableSchema-types";

/*
 * Creates the TemplateVariable's ComponentSchema, with the snapshot validator that checks the TemplateVariables and
 * resolves their storage by the given validateStorage.
 */
export const createTemplateVariableSchema = ({
  validateStorage,
}: CreateTemplateVariableSchemaParams = {}): CreateTemplateVariableSchemaResult => {
  const templateVariableSchema: TemplateVariableSchema = {
    name: templateVariableDefinition.inlineComponent.name,
    validate: ({ componentDraft }) =>
      validateTemplateVariableDraft({ componentDraft, validateStorage }),
  };

  return templateVariableSchema;
};
