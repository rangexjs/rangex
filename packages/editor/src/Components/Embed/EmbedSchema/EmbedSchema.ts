import { embedDefinition } from "../EmbedDefinition";
import { createEmbedAttrValidators } from "../EmbedDOMAttrs";
import { validateEmbedDraft } from "../ValidateEmbedDraft";
import type {
  CreateEmbedSchemaParams,
  CreateEmbedSchemaResult,
  EmbedSchema,
} from "./EmbedSchema-types";

/*
 * Creates the Embed's ComponentSchema: its attribute validators, the defaults replaced by the given ones (see
 * createEmbedAttrValidators), and the snapshot validator that checks the Embeds by them.
 */
export const createEmbedSchema = ({
  attrValidators = {},
}: CreateEmbedSchemaParams = {}): CreateEmbedSchemaResult => {
  const embedAttrValidators = createEmbedAttrValidators(attrValidators);

  const embedSchema: EmbedSchema = {
    name: embedDefinition.blockComponent.name,
    attrValidators: embedAttrValidators,
    validate: ({ componentDraft }) =>
      validateEmbedDraft({ componentDraft, attrValidators: embedAttrValidators }),
  };

  return embedSchema;
};
