import { separatorDefinition } from "../SeparatorDefinition";
import { validateSeparatorDraft } from "../ValidateSeparatorDraft";
import type { CreateSeparatorSchemaResult, SeparatorSchema } from "./SeparatorSchema-types";

/*
 * Creates the Separator's ComponentSchema, with the snapshot validator that checks the Separators.
 */
export const createSeparatorSchema = (): CreateSeparatorSchemaResult => {
  const separatorSchema: SeparatorSchema = {
    name: separatorDefinition.blockComponent.name,
    validate: ({ componentDraft }) => validateSeparatorDraft({ componentDraft }),
  };

  return separatorSchema;
};
