import { sourcePlaceholderDefinition } from "../SourcePlaceholderDefinition";
import { validateSourcePlaceholderDraft } from "../ValidateSourcePlaceholderDraft";
import type {
  CreateSourcePlaceholderSchemaResult,
  SourcePlaceholderSchema,
} from "./SourcePlaceholderSchema-types";

/*
 * Creates the SourcePlaceholder's ComponentSchema, with the snapshot validator that checks the SourcePlaceholders.
 */
export const createSourcePlaceholderSchema = (): CreateSourcePlaceholderSchemaResult => {
  const sourcePlaceholderSchema: SourcePlaceholderSchema = {
    name: sourcePlaceholderDefinition.blockComponent.name,
    validate: ({ componentDraft }) => validateSourcePlaceholderDraft({ componentDraft }),
  };

  return sourcePlaceholderSchema;
};
